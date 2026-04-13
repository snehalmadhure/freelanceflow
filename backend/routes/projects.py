from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from extensions import db
from models.project import Project, Category
from models.client import Client
from models.freelancer import Freelancer
from middleware.auth_middleware import get_current_user_id, get_current_role
from middleware.role_guard import require_role

projects_bp = Blueprint('projects', __name__)


@projects_bp.route('', methods=['GET'])
@jwt_required()
def list_projects():
    user_id = get_current_user_id()
    role    = get_current_role()

    status  = request.args.get('status')
    page    = int(request.args.get('page', 1))
    per_page= int(request.args.get('per_page', 10))

    query = db.session.query(Project)

    if role == 'client':
        client = db.session.query(Client).filter_by(UserID=user_id).first()
        if not client:
            return jsonify({'projects': [], 'total': 0}), 200
        query = query.filter_by(ClientID=client.ClientID)

    elif role == 'freelancer':
        freelancer = db.session.query(Freelancer).filter_by(UserID=user_id).first()
        if not freelancer:
            return jsonify({'projects': [], 'total': 0}), 200
        query = query.filter_by(FreelancerID=freelancer.FreelancerID)

    # host sees all

    if status:
        query = query.filter_by(ProjectStatus=status)

    total    = query.count()
    projects = query.order_by(Project.CreatedAt.desc()).offset((page-1)*per_page).limit(per_page).all()

    return jsonify({
        'projects': [p.to_dict() for p in projects],
        'total':    total,
        'page':     page,
        'per_page': per_page
    }), 200


@projects_bp.route('', methods=['POST'])
@require_role('client')
def create_project():
    user_id = get_current_user_id()
    client  = db.session.query(Client).filter_by(UserID=user_id).first()
    if not client:
        return jsonify({'error': 'Client profile not found'}), 404

    data = request.get_json()
    if not data.get('title'):
        return jsonify({'error': 'Project title is required'}), 400

    project = Project(
        ClientID      = client.ClientID,
        ProjectTitle  = data['title'],
        Description   = data.get('description', ''),
        TotalBudget   = data.get('budget', 0),
        CategoryID    = data.get('category_id'),
        ProjectStatus = data.get('status', 'open'),
        StartDate     = data.get('start_date'),
        EndDate       = data.get('end_date')
    )
    db.session.add(project)
    db.session.commit()

    return jsonify({'message': 'Project created', 'project': project.to_dict()}), 201


@projects_bp.route('/<int:project_id>', methods=['GET'])
@jwt_required()
def get_project(project_id):
    project = db.session.query(Project).get_or_404(project_id)
    data    = project.to_dict()
    data['tasks'] = [t.to_dict() for t in project.tasks]
    return jsonify(data), 200


@projects_bp.route('/<int:project_id>', methods=['PATCH'])
@require_role('client', 'host')
def update_project(project_id):
    project = db.session.query(Project).get_or_404(project_id)
    data    = request.get_json()

    for field, col in [('title','ProjectTitle'),('description','Description'),
                       ('budget','TotalBudget'),('status','ProjectStatus'),
                       ('start_date','StartDate'),('end_date','EndDate'),
                       ('category_id','CategoryID')]:
        if field in data:
            setattr(project, col, data[field])

    db.session.commit()
    return jsonify({'message': 'Project updated', 'project': project.to_dict()}), 200


@projects_bp.route('/<int:project_id>', methods=['DELETE'])
@require_role('client', 'host')
def delete_project(project_id):
    project = db.session.query(Project).get_or_404(project_id)
    db.session.delete(project)
    db.session.commit()
    return jsonify({'message': 'Project deleted'}), 200


@projects_bp.route('/categories', methods=['GET'])
def get_categories():
    cats = db.session.query(Category).all()
    return jsonify({'categories': [c.to_dict() for c in cats]}), 200
