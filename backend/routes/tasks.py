from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from datetime import datetime
from extensions import db
from models.task import Task, TaskAcceptance
from models.project import Project
from models.client import Client
from models.freelancer import Freelancer
from models.payment import Notification
from middleware.auth_middleware import get_current_user_id, get_current_role
from middleware.role_guard import require_role

tasks_bp = Blueprint('tasks', __name__)


def _notify(user_id, title, message, notif_type, ref_id=None, ref_type=None):
    n = Notification(UserID=user_id, Title=title, Message=message,
                     Type=notif_type, RefID=ref_id, RefType=ref_type)
    db.session.add(n)


@tasks_bp.route('', methods=['POST'])
@require_role('client')
def create_task():
    user_id = get_current_user_id()
    client  = db.session.query(Client).filter_by(UserID=user_id).first()
    data    = request.get_json()

    required = ['project_id', 'title']
    missing  = [f for f in required if not data.get(f)]
    if missing:
        return jsonify({'error': f'Missing: {", ".join(missing)}'}), 400

    project = db.session.query(Project).get_or_404(data['project_id'])
    if project.ClientID != client.ClientID:
        return jsonify({'error': 'Not your project'}), 403

    task = Task(
        ProjectID     = data['project_id'],
        AssignedTo    = data.get('assigned_to'),
        TaskTitle     = data['title'],
        Description   = data.get('description', ''),
        Deadline      = data.get('deadline'),
        Priority      = data.get('priority', 'medium'),
        AttachmentURL = data.get('attachment_url'),
        EstimatedHours= data.get('estimated_hours', 0),
        TaskStatus    = 'pending_acceptance' if data.get('assigned_to') else 'in_progress'
    )
    db.session.add(task)
    db.session.flush()

    # Notify freelancer
    if data.get('assigned_to'):
        freelancer = db.session.query(Freelancer).get(data['assigned_to'])
        if freelancer:
            _notify(
                freelancer.UserID,
                'New Task Assigned',
                f'You have a new task: {task.TaskTitle} from {client.CompanyName or client.FullName}',
                'task_assigned', task.TaskID, 'task'
            )

    db.session.commit()
    return jsonify({'message': 'Task created', 'task': task.to_dict()}), 201


@tasks_bp.route('/my', methods=['GET'])
@require_role('freelancer')
def my_tasks():
    user_id    = get_current_user_id()
    freelancer = db.session.query(Freelancer).filter_by(UserID=user_id).first()
    if not freelancer:
        return jsonify({'tasks': []}), 200

    status = request.args.get('status')
    query  = db.session.query(Task).filter_by(AssignedTo=freelancer.FreelancerID)
    if status:
        query = query.filter_by(TaskStatus=status)

    tasks = query.order_by(Task.CreatedAt.desc()).all()
    return jsonify({'tasks': [t.to_dict() for t in tasks]}), 200


@tasks_bp.route('/<int:task_id>', methods=['GET'])
@jwt_required()
def get_task(task_id):
    task = db.session.query(Task).get_or_404(task_id)
    data = task.to_dict()
    data['timelogs']     = [tl.to_dict() for tl in task.timelogs]
    data['deliverables'] = [d.to_dict()  for d  in task.deliverables]
    return jsonify(data), 200


@tasks_bp.route('/<int:task_id>/accept', methods=['PATCH'])
@require_role('freelancer')
def accept_task(task_id):
    user_id    = get_current_user_id()
    freelancer = db.session.query(Freelancer).filter_by(UserID=user_id).first()
    task       = db.session.query(Task).get_or_404(task_id)

    if task.AssignedTo != freelancer.FreelancerID:
        return jsonify({'error': 'This task is not assigned to you'}), 403
    if task.TaskStatus != 'pending_acceptance':
        return jsonify({'error': f'Task cannot be accepted (current status: {task.TaskStatus})'}), 400

    task.TaskStatus = 'accepted'
    log = TaskAcceptance(TaskID=task_id, FreelancerID=freelancer.FreelancerID, Action='accepted')
    db.session.add(log)

    # Notify client
    client_user_id = task.project.client.UserID if task.project and task.project.client else None
    if client_user_id:
        _notify(client_user_id, 'Task Accepted',
                f'{freelancer.full_name} accepted your task: {task.TaskTitle}',
                'task_accepted', task_id, 'task')

    db.session.commit()
    return jsonify({'message': 'Task accepted', 'task': task.to_dict()}), 200


@tasks_bp.route('/<int:task_id>/reject', methods=['PATCH'])
@require_role('freelancer')
def reject_task(task_id):
    user_id    = get_current_user_id()
    freelancer = db.session.query(Freelancer).filter_by(UserID=user_id).first()
    task       = db.session.query(Task).get_or_404(task_id)

    if task.AssignedTo != freelancer.FreelancerID:
        return jsonify({'error': 'This task is not assigned to you'}), 403
    if task.TaskStatus != 'pending_acceptance':
        return jsonify({'error': f'Task cannot be rejected (current status: {task.TaskStatus})'}), 400

    data    = request.get_json() or {}
    message = data.get('message', '')

    task.TaskStatus = 'rejected'
    log = TaskAcceptance(TaskID=task_id, FreelancerID=freelancer.FreelancerID,
                         Action='rejected', Message=message)
    db.session.add(log)

    # Notify client
    client_user_id = task.project.client.UserID if task.project and task.project.client else None
    if client_user_id:
        reason_txt = f' — {message}' if message else ''
        _notify(client_user_id, 'Task Declined',
                f'{freelancer.full_name} declined task: {task.TaskTitle}{reason_txt}',
                'task_rejected', task_id, 'task')

    db.session.commit()
    return jsonify({'message': 'Task rejected', 'task': task.to_dict()}), 200


@tasks_bp.route('/<int:task_id>/submit', methods=['PATCH'])
@require_role('freelancer')
def submit_task(task_id):
    user_id    = get_current_user_id()
    freelancer = db.session.query(Freelancer).filter_by(UserID=user_id).first()
    task       = db.session.query(Task).get_or_404(task_id)

    if task.AssignedTo != freelancer.FreelancerID:
        return jsonify({'error': 'Not your task'}), 403
    if task.TaskStatus not in ('accepted', 'in_progress', 'revision_requested'):
        return jsonify({'error': 'Task cannot be submitted from current status'}), 400

    task.TaskStatus = 'submitted'

    client_user_id = task.project.client.UserID if task.project and task.project.client else None
    if client_user_id:
        _notify(client_user_id, 'Work Submitted',
                f'{freelancer.full_name} submitted work for {task.TaskTitle}',
                'deliverable_submitted', task_id, 'task')

    db.session.commit()
    return jsonify({'message': 'Task submitted', 'task': task.to_dict()}), 200


@tasks_bp.route('/<int:task_id>/approve', methods=['PATCH'])
@require_role('client')
def approve_task(task_id):
    task = db.session.query(Task).get_or_404(task_id)
    if task.TaskStatus != 'submitted':
        return jsonify({'error': 'Task is not in submitted state'}), 400

    task.TaskStatus = 'approved'

    # Notify freelancer
    if task.freelancer:
        _notify(task.freelancer.UserID, 'Work Approved! 🎉',
                f'Your work was approved! Invoice will be generated for {task.TaskTitle}.',
                'work_approved', task_id, 'task')

    db.session.commit()
    return jsonify({'message': 'Task approved', 'task': task.to_dict()}), 200


@tasks_bp.route('/<int:task_id>/revision', methods=['PATCH'])
@require_role('client')
def request_revision(task_id):
    task = db.session.query(Task).get_or_404(task_id)
    data = request.get_json() or {}

    if task.TaskStatus != 'submitted':
        return jsonify({'error': 'Task is not in submitted state'}), 400

    task.TaskStatus = 'revision_requested'

    if task.freelancer:
        feedback = data.get('feedback', '')
        _notify(task.freelancer.UserID, 'Revision Requested',
                f'Revision needed on {task.TaskTitle}. Feedback: {feedback}',
                'revision_requested', task_id, 'task')

    db.session.commit()
    return jsonify({'message': 'Revision requested', 'task': task.to_dict()}), 200
