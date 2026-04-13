from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from extensions import db
from models.freelancer import Freelancer
from middleware.auth_middleware import get_current_user_id, get_current_role
from middleware.role_guard import require_role

freelancers_bp = Blueprint('freelancers', __name__)


@freelancers_bp.route('', methods=['GET'])
@jwt_required()
def list_freelancers():
    skill       = request.args.get('skill', '').strip()
    status      = request.args.get('status')
    min_rate    = request.args.get('min_rate', type=float)
    max_rate    = request.args.get('max_rate', type=float)
    min_rating  = request.args.get('min_rating', type=float)
    page        = int(request.args.get('page', 1))
    per_page    = int(request.args.get('per_page', 12))

    query = db.session.query(Freelancer)

    if skill:
        query = query.filter(Freelancer.SkillSet.ilike(f'%{skill}%'))
    if status:
        query = query.filter_by(Status=status)
    if min_rate is not None:
        query = query.filter(Freelancer.HourlyRate >= min_rate)
    if max_rate is not None:
        query = query.filter(Freelancer.HourlyRate <= max_rate)
    if min_rating is not None:
        query = query.filter(Freelancer.AverageRating >= min_rating)

    total       = query.count()
    freelancers = query.order_by(Freelancer.AverageRating.desc()).offset((page-1)*per_page).limit(per_page).all()

    return jsonify({
        'freelancers': [f.to_dict() for f in freelancers],
        'total':       total,
        'page':        page,
        'per_page':    per_page
    }), 200


@freelancers_bp.route('/<int:freelancer_id>', methods=['GET'])
@jwt_required()
def get_freelancer(freelancer_id):
    freelancer = db.session.query(Freelancer).get_or_404(freelancer_id)
    data = freelancer.to_dict()
    data['reviews'] = [r.to_dict() for r in freelancer.reviews[-5:]]
    return jsonify(data), 200


@freelancers_bp.route('/profile', methods=['GET'])
@require_role('freelancer')
def my_profile():
    user_id    = get_current_user_id()
    freelancer = db.session.query(Freelancer).filter_by(UserID=user_id).first()
    if not freelancer:
        return jsonify({'error': 'Profile not found'}), 404
    return jsonify(freelancer.to_dict(include_private=True)), 200


@freelancers_bp.route('/profile', methods=['PATCH'])
@require_role('freelancer')
def update_profile():
    user_id    = get_current_user_id()
    freelancer = db.session.query(Freelancer).filter_by(UserID=user_id).first()
    if not freelancer:
        return jsonify({'error': 'Profile not found'}), 404

    data = request.get_json()
    field_map = {
        'first_name':     'FirstName',
        'last_name':      'LastName',
        'phone':          'Phone',
        'skills':         'SkillSet',
        'hourly_rate':    'HourlyRate',
        'bio':            'Bio',
        'portfolio_url':  'PortfolioURL',
        'profile_pic':    'ProfilePic',
        'payment_method': 'PaymentMethod',
    }
    for key, col in field_map.items():
        if key in data:
            val = data[key]
            if key == 'skills' and isinstance(val, list):
                val = ','.join(val)
            setattr(freelancer, col, val)

    db.session.commit()
    return jsonify({'message': 'Profile updated', 'profile': freelancer.to_dict(include_private=True)}), 200


@freelancers_bp.route('/availability', methods=['PATCH'])
@require_role('freelancer')
def update_availability():
    user_id    = get_current_user_id()
    freelancer = db.session.query(Freelancer).filter_by(UserID=user_id).first()
    if not freelancer:
        return jsonify({'error': 'Profile not found'}), 404

    data   = request.get_json()
    status = data.get('status')
    if status not in ('available', 'busy', 'unavailable'):
        return jsonify({'error': 'Invalid status value'}), 400

    freelancer.Status = status
    db.session.commit()
    return jsonify({'message': f'Availability set to {status}', 'status': status}), 200
