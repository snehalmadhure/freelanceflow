from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, create_refresh_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import date
from extensions import db
from models.user import User
from models.client import Client
from models.freelancer import Freelancer

auth_bp = Blueprint('auth', __name__)


@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    required = ['email', 'password', 'role']
    missing = [f for f in required if not data.get(f)]
    if missing:
        return jsonify({'error': f'Missing fields: {", ".join(missing)}'}), 400

    email = data['email'].strip().lower()
    role  = data['role'].strip().lower()

    if role not in ('client', 'freelancer'):
        return jsonify({'error': 'Role must be "client" or "freelancer"'}), 400

    if db.session.query(User).filter_by(Email=email).first():
        return jsonify({'error': 'Email already registered'}), 409

    if len(data['password']) < 8:
        return jsonify({'error': 'Password must be at least 8 characters'}), 400

    hashed_pw = generate_password_hash(data['password'])
    user = User(Email=email, PasswordHash=hashed_pw, Role=role)
    db.session.add(user)
    db.session.flush()  # get UserID before commit

    if role == 'client':
        profile = Client(
            UserID      = user.UserID,
            FullName    = data.get('full_name', ''),
            CompanyName = data.get('company_name', ''),
            Phone       = data.get('phone', ''),
            City        = data.get('city', ''),
            Country     = data.get('country', 'India')
        )
        db.session.add(profile)

    elif role == 'freelancer':
        profile = Freelancer(
            UserID    = user.UserID,
            FirstName = data.get('first_name', ''),
            LastName  = data.get('last_name', ''),
            Phone     = data.get('phone', ''),
            SkillSet  = data.get('skills', ''),
            HourlyRate= data.get('hourly_rate', 0),
            Bio       = data.get('bio', ''),
            JoinDate  = date.today()
        )
        db.session.add(profile)

    db.session.commit()

    access_token  = create_access_token(identity=user.UserID, additional_claims={'role': role})
    refresh_token = create_refresh_token(identity=user.UserID)

    return jsonify({
        'message':       'Registration successful',
        'access_token':  access_token,
        'refresh_token': refresh_token,
        'user':          user.to_dict()
    }), 201


@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    if not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Email and password are required'}), 400

    email = data['email'].strip().lower()
    user  = db.session.query(User).filter_by(Email=email).first()

    if not user or not check_password_hash(user.PasswordHash, data['password']):
        return jsonify({'error': 'Invalid email or password'}), 401

    if not user.IsActive:
        return jsonify({'error': 'Account is suspended. Contact support.'}), 403

    access_token  = create_access_token(identity=user.UserID, additional_claims={'role': user.Role})
    refresh_token = create_refresh_token(identity=user.UserID)

    # Get profile
    profile = {}
    if user.Role == 'client' and user.client_profile:
        profile = user.client_profile.to_dict()
    elif user.Role == 'freelancer' and user.freelancer_profile:
        profile = user.freelancer_profile.to_dict(include_private=True)

    return jsonify({
        'message':       'Login successful',
        'access_token':  access_token,
        'refresh_token': refresh_token,
        'user':          user.to_dict(),
        'profile':       profile
    }), 200


@auth_bp.route('/refresh', methods=['POST'])
@jwt_required(refresh=True)
def refresh():
    user_id = get_jwt_identity()
    user    = db.session.query(User).get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    new_token = create_access_token(identity=user_id, additional_claims={'role': user.Role})
    return jsonify({'access_token': new_token}), 200


@auth_bp.route('/logout', methods=['POST'])
@jwt_required()
def logout():
    # Client-side token removal; server-side blocklist can be added later
    return jsonify({'message': 'Logged out successfully'}), 200


@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def me():
    from flask_jwt_extended import get_jwt
    user_id = get_jwt_identity()
    user    = db.session.query(User).get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404

    profile = {}
    if user.Role == 'client' and user.client_profile:
        profile = user.client_profile.to_dict()
    elif user.Role == 'freelancer' and user.freelancer_profile:
        profile = user.freelancer_profile.to_dict(include_private=True)

    return jsonify({'user': user.to_dict(), 'profile': profile}), 200


@auth_bp.route('/forgot-password', methods=['POST'])
def forgot_password():
    data  = request.get_json()
    email = data.get('email', '').strip().lower()
    user  = db.session.query(User).filter_by(Email=email).first()
    # Always return 200 to prevent email enumeration
    if user:
        # TODO: send reset email via email_service
        pass
    return jsonify({'message': 'If that email exists, a reset link has been sent.'}), 200
