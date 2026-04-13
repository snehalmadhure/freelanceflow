from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from datetime import datetime
from extensions import db
from models.invoice import Invoice, Payment
from models.freelancer import Freelancer
from middleware.auth_middleware import get_current_user_id, get_current_role
from middleware.role_guard import require_role

payments_bp = Blueprint('payments', __name__)


@payments_bp.route('', methods=['POST'])
@require_role('client')
def create_payment():
    data       = request.get_json()
    invoice_id = data.get('invoice_id')
    if not invoice_id:
        return jsonify({'error': 'invoice_id is required'}), 400

    invoice = db.session.query(Invoice).get_or_404(invoice_id)

    payment = Payment(
        InvoiceID        = invoice_id,
        AmountPaid       = invoice.InvoiceAmount,
        PaymentMode      = data.get('payment_mode', 'card'),
        PaymentStatus    = 'completed',
        PaymentDate      = datetime.utcnow(),
        TransactionRef   = data.get('transaction_ref', ''),
        PlatformFee      = invoice.PlatformFee,
        FreelancerEarning= invoice.InvoiceAmount
    )
    db.session.add(payment)
    invoice.InvoiceStatus = 'paid'

    # Update freelancer total earnings
    freelancer = db.session.query(Freelancer).get(invoice.FreelancerID)
    if freelancer:
        freelancer.TotalEarnings = float(freelancer.TotalEarnings or 0) + float(invoice.InvoiceAmount)

    db.session.commit()
    return jsonify({'message': 'Payment recorded', 'payment': payment.to_dict()}), 201


@payments_bp.route('/history', methods=['GET'])
@jwt_required()
def payment_history():
    user_id = get_current_user_id()
    role    = get_current_role()

    if role == 'client':
        from models.client import Client
        client   = db.session.query(Client).filter_by(UserID=user_id).first()
        invoices = db.session.query(Invoice).filter_by(ClientID=client.ClientID).all() if client else []
    elif role == 'freelancer':
        fl       = db.session.query(Freelancer).filter_by(UserID=user_id).first()
        invoices = db.session.query(Invoice).filter_by(FreelancerID=fl.FreelancerID).all() if fl else []
    else:
        invoices = db.session.query(Invoice).all()

    invoice_ids = [i.InvoiceID for i in invoices]
    payments    = db.session.query(Payment).filter(Payment.InvoiceID.in_(invoice_ids)).order_by(Payment.CreatedAt.desc()).all()
    return jsonify({'payments': [p.to_dict() for p in payments]}), 200
