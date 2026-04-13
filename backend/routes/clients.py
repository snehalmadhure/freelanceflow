from flask import Blueprint, request, jsonify
from extensions import db
from models.client import Client
from middleware.auth_middleware import get_current_user_id
from middleware.role_guard import require_role

clients_bp = Blueprint('clients', __name__)


@clients_bp.route('/profile', methods=['GET'])
@require_role('client')
def my_profile():
    user_id = get_current_user_id()
    client  = db.session.query(Client).filter_by(UserID=user_id).first()
    if not client:
        return jsonify({'error': 'Profile not found'}), 404
    return jsonify(client.to_dict()), 200


@clients_bp.route('/profile', methods=['PATCH'])
@require_role('client')
def update_profile():
    user_id = get_current_user_id()
    client  = db.session.query(Client).filter_by(UserID=user_id).first()
    if not client:
        return jsonify({'error': 'Profile not found'}), 404

    data = request.get_json()
    field_map = {
        'full_name':    'FullName',
        'company_name': 'CompanyName',
        'phone':        'Phone',
        'address':      'Address',
        'city':         'City',
        'country':      'Country',
        'profile_pic':  'ProfilePic'
    }
    for key, col in field_map.items():
        if key in data:
            setattr(client, col, data[key])

    db.session.commit()
    return jsonify({'message': 'Profile updated', 'profile': client.to_dict()}), 200
