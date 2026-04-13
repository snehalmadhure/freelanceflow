from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from datetime import date
from extensions import db
from models.timelog import TimeLog, Deliverable
from models.task import Task
from models.freelancer import Freelancer
from middleware.auth_middleware import get_current_user_id
from middleware.role_guard import require_role

timelogs_bp = Blueprint('timelogs', __name__)


@timelogs_bp.route('', methods=['POST'])
@require_role('freelancer')
def log_time():
    user_id    = get_current_user_id()
    freelancer = db.session.query(Freelancer).filter_by(UserID=user_id).first()
    data       = request.get_json()

    required = ['task_id', 'hours_worked']
    missing  = [f for f in required if not data.get(f)]
    if missing:
        return jsonify({'error': f'Missing: {", ".join(missing)}'}), 400

    task = db.session.query(Task).get_or_404(data['task_id'])
    if task.AssignedTo != freelancer.FreelancerID:
        return jsonify({'error': 'Not your task'}), 403

    log = TimeLog(
        TaskID       = data['task_id'],
        FreelancerID = freelancer.FreelancerID,
        WorkDate     = data.get('work_date', date.today().isoformat()),
        HoursWorked  = data['hours_worked'],
        Notes        = data.get('notes', '')
    )
    db.session.add(log)
    db.session.commit()
    return jsonify({'message': 'Time logged', 'timelog': log.to_dict()}), 201


@timelogs_bp.route('/task/<int:task_id>', methods=['GET'])
@jwt_required()
def task_timelogs(task_id):
    logs = db.session.query(TimeLog).filter_by(TaskID=task_id).order_by(TimeLog.WorkDate.desc()).all()
    total_hours = sum(float(l.HoursWorked) for l in logs)
    return jsonify({'timelogs': [l.to_dict() for l in logs], 'total_hours': total_hours}), 200


@timelogs_bp.route('/my', methods=['GET'])
@require_role('freelancer')
def my_timelogs():
    user_id    = get_current_user_id()
    freelancer = db.session.query(Freelancer).filter_by(UserID=user_id).first()
    logs       = db.session.query(TimeLog).filter_by(FreelancerID=freelancer.FreelancerID).order_by(TimeLog.WorkDate.desc()).all()
    total      = sum(float(l.HoursWorked) for l in logs)
    return jsonify({'timelogs': [l.to_dict() for l in logs], 'total_hours': total}), 200


# ── Deliverables ────────────────────────────────────────────────────────────

deliverables_bp = Blueprint('deliverables', __name__)


@deliverables_bp.route('', methods=['POST'])
@require_role('freelancer')
def submit_deliverable():
    user_id    = get_current_user_id()
    freelancer = db.session.query(Freelancer).filter_by(UserID=user_id).first()
    data       = request.get_json()

    if not data.get('task_id'):
        return jsonify({'error': 'task_id is required'}), 400

    task = db.session.query(Task).get_or_404(data['task_id'])
    if task.AssignedTo != freelancer.FreelancerID:
        return jsonify({'error': 'Not your task'}), 403

    deliverable = Deliverable(
        TaskID       = data['task_id'],
        FreelancerID = freelancer.FreelancerID,
        FileURL      = data.get('file_url', ''),
        FileName     = data.get('file_name', ''),
        Notes        = data.get('notes', '')
    )
    db.session.add(deliverable)
    task.TaskStatus = 'submitted'
    db.session.commit()
    return jsonify({'message': 'Deliverable submitted', 'deliverable': deliverable.to_dict()}), 201


@deliverables_bp.route('/task/<int:task_id>', methods=['GET'])
@jwt_required()
def task_deliverables(task_id):
    deliverables = db.session.query(Deliverable).filter_by(TaskID=task_id).order_by(Deliverable.SubmittedAt.desc()).all()
    return jsonify({'deliverables': [d.to_dict() for d in deliverables]}), 200


@deliverables_bp.route('/<int:deliverable_id>/review', methods=['PATCH'])
@require_role('client')
def review_deliverable(deliverable_id):
    from datetime import datetime
    data        = request.get_json()
    deliverable = db.session.query(Deliverable).get_or_404(deliverable_id)
    action      = data.get('action')  # 'approved' or 'revision_requested'

    if action not in ('approved', 'revision_requested'):
        return jsonify({'error': 'action must be "approved" or "revision_requested"'}), 400

    deliverable.ReviewStatus   = action
    deliverable.ClientFeedback = data.get('feedback', '')
    deliverable.ReviewedAt     = datetime.utcnow()

    task = db.session.query(Task).get(deliverable.TaskID)
    if task:
        task.TaskStatus = action

    db.session.commit()
    return jsonify({'message': f'Deliverable {action}', 'deliverable': deliverable.to_dict()}), 200
