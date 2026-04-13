from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from datetime import date
from extensions import db
from models.invoice import Invoice, Payment
from models.project import Project
from models.task import Task
from models.client import Client
from models.freelancer import Freelancer
from middleware.auth_middleware import get_current_user_id, get_current_role
from middleware.role_guard import require_role
import random, string

invoices_bp = Blueprint('invoices', __name__)


def _generate_invoice_number():
    yr  = date.today().year
    rnd = ''.join(random.choices(string.digits, k=6))
    return f'INV-{yr}-{rnd}'


@invoices_bp.route('/generate/<int:project_id>', methods=['POST'])
@require_role('client')
def generate_invoice(project_id):
    from flask import current_app
    user_id = get_current_user_id()
    client  = db.session.query(Client).filter_by(UserID=user_id).first()
    project = db.session.query(Project).get_or_404(project_id)

    if project.ClientID != client.ClientID:
        return jsonify({'error': 'Not your project'}), 403

    # Sum up approved tasks' estimated hours × freelancer hourly rate
    approved_tasks = db.session.query(Task).filter_by(ProjectID=project_id, TaskStatus='approved').all()
    if not approved_tasks:
        return jsonify({'error': 'No approved tasks to invoice'}), 400

    # Assume all tasks assigned to same freelancer for simplicity
    freelancer_id = approved_tasks[0].AssignedTo
    freelancer    = db.session.query(Freelancer).get(freelancer_id)
    if not freelancer:
        return jsonify({'error': 'Freelancer not found'}), 404

    subtotal    = sum(float(t.EstimatedHours or 0) * float(freelancer.HourlyRate or 0) for t in approved_tasks)
    commission  = current_app.config.get('PLATFORM_COMMISSION_PCT', 10.0)
    platform_fee= round(subtotal * commission / 100, 2)
    total       = round(subtotal - platform_fee, 2)

    data    = request.get_json() or {}
    invoice = Invoice(
        InvoiceNumber = _generate_invoice_number(),
        ClientID      = client.ClientID,
        FreelancerID  = freelancer_id,
        ProjectID     = project_id,
        InvoiceDate   = date.today(),
        DueDate       = data.get('due_date'),
        SubTotal      = subtotal,
        PlatformFee   = platform_fee,
        InvoiceAmount = total,
        InvoiceStatus = 'sent',
        Notes         = data.get('notes', '')
    )
    db.session.add(invoice)
    db.session.commit()
    return jsonify({'message': 'Invoice generated', 'invoice': invoice.to_dict()}), 201


@invoices_bp.route('', methods=['GET'])
@jwt_required()
def list_invoices():
    user_id = get_current_user_id()
    role    = get_current_role()
    status  = request.args.get('status')
    query   = db.session.query(Invoice)

    if role == 'client':
        client = db.session.query(Client).filter_by(UserID=user_id).first()
        query  = query.filter_by(ClientID=client.ClientID) if client else query.filter_by(ClientID=-1)
    elif role == 'freelancer':
        fl    = db.session.query(Freelancer).filter_by(UserID=user_id).first()
        query = query.filter_by(FreelancerID=fl.FreelancerID) if fl else query.filter_by(FreelancerID=-1)

    if status:
        query = query.filter_by(InvoiceStatus=status)

    invoices = query.order_by(Invoice.CreatedAt.desc()).all()
    return jsonify({'invoices': [i.to_dict() for i in invoices]}), 200


@invoices_bp.route('/<int:invoice_id>', methods=['GET'])
@jwt_required()
def get_invoice(invoice_id):
    invoice = db.session.query(Invoice).get_or_404(invoice_id)
    return jsonify(invoice.to_dict()), 200
