from functools import wraps
from flask import jsonify
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity, get_jwt


def jwt_required_custom(fn):
    """Standard JWT validation — any authenticated user."""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        try:
            verify_jwt_in_request()
        except Exception as e:
            return jsonify({'error': 'Authentication required', 'detail': str(e)}), 401
        return fn(*args, **kwargs)
    return wrapper


def get_current_user_id():
    return get_jwt_identity()


def get_current_role():
    return get_jwt().get('role')
