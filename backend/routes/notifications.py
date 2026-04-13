from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from extensions import db
from models.payment import Notification
from middleware.auth_middleware import get_current_user_id

notifications_bp = Blueprint('notifications', __name__)


@notifications_bp.route('', methods=['GET'])
@jwt_required()
def list_notifications():
    user_id  = get_current_user_id()
    unread_only = request.args.get('unread', 'false').lower() == 'true'
    page     = int(request.args.get('page', 1))
    per_page = int(request.args.get('per_page', 20))

    query = db.session.query(Notification).filter_by(UserID=user_id)
    if unread_only:
        query = query.filter_by(IsRead=False)

    total  = query.count()
    unread = db.session.query(Notification).filter_by(UserID=user_id, IsRead=False).count()
    notifs = query.order_by(Notification.CreatedAt.desc()).offset((page-1)*per_page).limit(per_page).all()

    return jsonify({
        'notifications': [n.to_dict() for n in notifs],
        'unread_count':  unread,
        'total':         total
    }), 200


@notifications_bp.route('/<int:notif_id>/read', methods=['PATCH'])
@jwt_required()
def mark_read(notif_id):
    user_id = get_current_user_id()
    notif   = db.session.query(Notification).get_or_404(notif_id)
    if notif.UserID != user_id:
        return jsonify({'error': 'Forbidden'}), 403
    notif.IsRead = True
    db.session.commit()
    return jsonify({'message': 'Marked as read'}), 200


@notifications_bp.route('/read-all', methods=['PATCH'])
@jwt_required()
def mark_all_read():
    user_id = get_current_user_id()
    db.session.query(Notification).filter_by(UserID=user_id, IsRead=False).update({'IsRead': True})
    db.session.commit()
    return jsonify({'message': 'All notifications marked as read'}), 200
