from flask import Blueprint, request, jsonify
from extensions import db
from models.user import User
from models.project import Project
from models.invoice import Invoice, Payment
from models.payment import Dispute
from models.freelancer import Freelancer
from models.client import Client
from middleware.role_guard import require_role
from sqlalchemy import func

admin_bp = Blueprint('admin', __name__)


@admin_bp.route('/stats', methods=['GET'])
@require_role('host')
def platform_stats():
    total_users      = db.session.query(User).count()
    total_clients    = db.session.query(Client).count()
    total_freelancers= db.session.query(Freelancer).count()
    active_projects  = db.session.query(Project).filter_by(ProjectStatus='in_progress').count()
    total_projects   = db.session.query(Project).count()
    completed        = db.session.query(Project).filter_by(ProjectStatus='completed').count()
    open_disputes    = db.session.query(Dispute).filter_by(Status='open').count()
    total_revenue    = db.session.query(func.sum(Payment.PlatformFee)).filter_by(PaymentStatus='completed').scalar() or 0

    return jsonify({
        'total_users':       total_users,
        'total_clients':     total_clients,
        'total_freelancers': total_freelancers,
        'active_projects':   active_projects,
        'total_projects':    total_projects,
        'completed_projects':completed,
        'open_disputes':     open_disputes,
        'platform_revenue':  float(total_revenue)
    }), 200


@admin_bp.route('/users', methods=['GET'])
@require_role('host')
def list_users():
    role     = request.args.get('role')
    is_active= request.args.get('active')
    page     = int(request.args.get('page', 1))
    per_page = int(request.args.get('per_page', 20))

    query = db.session.query(User)
    if role:
        query = query.filter_by(Role=role)
    if is_active is not None:
        query = query.filter_by(IsActive=(is_active.lower() == 'true'))

    total = query.count()
    users = query.order_by(User.CreatedAt.desc()).offset((page-1)*per_page).limit(per_page).all()
    return jsonify({'users': [u.to_dict() for u in users], 'total': total}), 200


@admin_bp.route('/users/<int:user_id>/suspend', methods=['PATCH'])
@require_role('host')
def suspend_user(user_id):
    user = db.session.query(User).get_or_404(user_id)
    if user.Role == 'host':
        return jsonify({'error': 'Cannot suspend admin'}), 403
    user.IsActive = not user.IsActive
    db.session.commit()
    action = 'suspended' if not user.IsActive else 'activated'
    return jsonify({'message': f'User {action}', 'is_active': user.IsActive}), 200


@admin_bp.route('/users/<int:user_id>', methods=['DELETE'])
@require_role('host')
def delete_user(user_id):
    user = db.session.query(User).get_or_404(user_id)
    if user.Role == 'host':
        return jsonify({'error': 'Cannot delete admin'}), 403
    db.session.delete(user)
    db.session.commit()
    return jsonify({'message': 'User deleted'}), 200


@admin_bp.route('/projects', methods=['GET'])
@require_role('host')
def all_projects():
    status   = request.args.get('status')
    page     = int(request.args.get('page', 1))
    per_page = int(request.args.get('per_page', 20))
    query    = db.session.query(Project)
    if status:
        query = query.filter_by(ProjectStatus=status)
    total    = query.count()
    projects = query.order_by(Project.CreatedAt.desc()).offset((page-1)*per_page).limit(per_page).all()
    return jsonify({'projects': [p.to_dict() for p in projects], 'total': total}), 200


@admin_bp.route('/reports/top-freelancers', methods=['GET'])
@require_role('host')
def top_freelancers():
    freelancers = db.session.query(Freelancer).order_by(Freelancer.TotalEarnings.desc()).limit(10).all()
    return jsonify({'freelancers': [f.to_dict() for f in freelancers]}), 200


@admin_bp.route('/reports/revenue', methods=['GET'])
@require_role('host')
def revenue_report():
    from sqlalchemy import extract
    rows = db.session.query(
        extract('year',  Payment.PaymentDate).label('year'),
        extract('month', Payment.PaymentDate).label('month'),
        func.sum(Payment.PlatformFee).label('revenue')
    ).filter_by(PaymentStatus='completed').group_by('year', 'month').order_by('year', 'month').all()

    return jsonify({'revenue': [
        {'year': int(r.year), 'month': int(r.month), 'revenue': float(r.revenue or 0)}
        for r in rows
    ]}), 200
