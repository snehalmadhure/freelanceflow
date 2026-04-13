from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from extensions import db
from models.payment import Review, Dispute
from models.project import Project
from models.client import Client
from models.freelancer import Freelancer
from middleware.auth_middleware import get_current_user_id
from middleware.role_guard import require_role
from sqlalchemy import func

reviews_bp = Blueprint('reviews', __name__)


@reviews_bp.route('', methods=['POST'])
@require_role('client')
def post_review():
    user_id = get_current_user_id()
    client  = db.session.query(Client).filter_by(UserID=user_id).first()
    data    = request.get_json()

    required = ['project_id', 'freelancer_id', 'rating']
    missing  = [f for f in required if not data.get(f)]
    if missing:
        return jsonify({'error': f'Missing: {", ".join(missing)}'}), 400

    if not (1 <= int(data['rating']) <= 5):
        return jsonify({'error': 'Rating must be 1–5'}), 400

    # Prevent duplicate reviews
    existing = db.session.query(Review).filter_by(ProjectID=data['project_id'], ClientID=client.ClientID).first()
    if existing:
        return jsonify({'error': 'You already reviewed this project'}), 409

    review = Review(
        ProjectID    = data['project_id'],
        ClientID     = client.ClientID,
        FreelancerID = data['freelancer_id'],
        Rating       = data['rating'],
        Comment      = data.get('comment', '')
    )
    db.session.add(review)

    # Recalculate freelancer average rating
    freelancer = db.session.query(Freelancer).get(data['freelancer_id'])
    if freelancer:
        avg = db.session.query(func.avg(Review.Rating)).filter_by(FreelancerID=data['freelancer_id']).scalar()
        freelancer.AverageRating = round(float(avg), 2) if avg else 0

    db.session.commit()
    return jsonify({'message': 'Review posted', 'review': review.to_dict()}), 201


@reviews_bp.route('/freelancer/<int:freelancer_id>', methods=['GET'])
@jwt_required()
def freelancer_reviews(freelancer_id):
    reviews = db.session.query(Review).filter_by(FreelancerID=freelancer_id).order_by(Review.CreatedAt.desc()).all()
    avg     = db.session.query(func.avg(Review.Rating)).filter_by(FreelancerID=freelancer_id).scalar()
    return jsonify({
        'reviews':        [r.to_dict() for r in reviews],
        'average_rating': round(float(avg), 2) if avg else 0,
        'total_reviews':  len(reviews)
    }), 200


# ── Disputes ─────────────────────────────────────────────────────────────────

disputes_bp = Blueprint('disputes', __name__)


@disputes_bp.route('', methods=['POST'])
@jwt_required()
def raise_dispute():
    user_id = get_current_user_id()
    data    = request.get_json()

    if not data.get('project_id') or not data.get('reason'):
        return jsonify({'error': 'project_id and reason are required'}), 400

    dispute = Dispute(ProjectID=data['project_id'], RaisedBy=user_id, Reason=data['reason'])
    db.session.add(dispute)
    db.session.commit()
    return jsonify({'message': 'Dispute raised', 'dispute': dispute.to_dict()}), 201


@disputes_bp.route('', methods=['GET'])
@jwt_required()
def list_disputes():
    status   = request.args.get('status')
    query    = db.session.query(Dispute)
    if status:
        query = query.filter_by(Status=status)
    disputes = query.order_by(Dispute.CreatedAt.desc()).all()
    return jsonify({'disputes': [d.to_dict() for d in disputes]}), 200


@disputes_bp.route('/<int:dispute_id>/resolve', methods=['PATCH'])
@require_role('host')
def resolve_dispute(dispute_id):
    from datetime import datetime
    user_id  = get_current_user_id()
    dispute  = db.session.query(Dispute).get_or_404(dispute_id)
    data     = request.get_json()

    dispute.Status     = 'resolved'
    dispute.Resolution = data.get('resolution', '')
    dispute.ResolvedBy = user_id
    dispute.ResolvedAt = datetime.utcnow()
    db.session.commit()
    return jsonify({'message': 'Dispute resolved', 'dispute': dispute.to_dict()}), 200
