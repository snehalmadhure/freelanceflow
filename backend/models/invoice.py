from extensions import db
from datetime import datetime


class Invoice(db.Model):
    __tablename__ = 'Invoices'

    InvoiceID     = db.Column(db.Integer, primary_key=True, autoincrement=True)
    InvoiceNumber = db.Column(db.String(50), unique=True)
    ClientID      = db.Column(db.Integer, db.ForeignKey('Clients.ClientID', ondelete='CASCADE'), nullable=False)
    FreelancerID  = db.Column(db.Integer, db.ForeignKey('Freelancers.FreelancerID', ondelete='CASCADE'), nullable=False)
    ProjectID     = db.Column(db.Integer, db.ForeignKey('Projects.ProjectID', ondelete='CASCADE'), nullable=False)
    InvoiceDate   = db.Column(db.Date, nullable=False)
    DueDate       = db.Column(db.Date)
    SubTotal      = db.Column(db.Numeric(12, 2), default=0.00)
    PlatformFee   = db.Column(db.Numeric(12, 2), default=0.00)
    InvoiceAmount = db.Column(db.Numeric(12, 2), nullable=False)
    InvoiceStatus = db.Column(
        db.Enum('draft', 'sent', 'paid', 'overdue', 'cancelled'),
        default='draft'
    )
    Notes     = db.Column(db.Text)
    CreatedAt = db.Column(db.DateTime, default=datetime.utcnow)

    client     = db.relationship('Client',     back_populates='invoices')
    freelancer = db.relationship('Freelancer', back_populates='invoices')
    project    = db.relationship('Project',    back_populates='invoices')
    payments   = db.relationship('Payment',    back_populates='invoice')

    def to_dict(self):
        return {
            'invoice_id':     self.InvoiceID,
            'invoice_number': self.InvoiceNumber,
            'client_id':      self.ClientID,
            'freelancer_id':  self.FreelancerID,
            'project_id':     self.ProjectID,
            'invoice_date':   self.InvoiceDate.isoformat()  if self.InvoiceDate   else None,
            'due_date':       self.DueDate.isoformat()       if self.DueDate       else None,
            'subtotal':       float(self.SubTotal)           if self.SubTotal      else 0,
            'platform_fee':   float(self.PlatformFee)        if self.PlatformFee   else 0,
            'amount':         float(self.InvoiceAmount)      if self.InvoiceAmount else 0,
            'status':         self.InvoiceStatus,
            'notes':          self.Notes,
            'project_title':  self.project.ProjectTitle       if self.project      else None,
            'client_name':    self.client.FullName            if self.client       else None,
            'freelancer_name':self.freelancer.full_name       if self.freelancer   else None
        }


class Payment(db.Model):
    __tablename__ = 'Payments'

    PaymentID         = db.Column(db.Integer, primary_key=True, autoincrement=True)
    InvoiceID         = db.Column(db.Integer, db.ForeignKey('Invoices.InvoiceID', ondelete='CASCADE'), nullable=False)
    PaymentDate       = db.Column(db.DateTime)
    AmountPaid        = db.Column(db.Numeric(12, 2), nullable=False)
    PaymentMode       = db.Column(db.Enum('card','bank_transfer','upi','paypal','wallet'), default='card')
    PaymentStatus     = db.Column(db.Enum('pending','completed','failed','refunded'), default='pending')
    TransactionRef    = db.Column(db.String(255))
    RazorpayOrderID   = db.Column(db.String(255))
    RazorpayPaymentID = db.Column(db.String(255))
    PlatformFee       = db.Column(db.Numeric(10, 2), default=0.00)
    FreelancerEarning = db.Column(db.Numeric(10, 2), default=0.00)
    CreatedAt         = db.Column(db.DateTime, default=datetime.utcnow)

    invoice = db.relationship('Invoice', back_populates='payments')

    def to_dict(self):
        return {
            'payment_id':          self.PaymentID,
            'invoice_id':          self.InvoiceID,
            'payment_date':        self.PaymentDate.isoformat()   if self.PaymentDate else None,
            'amount_paid':         float(self.AmountPaid)          if self.AmountPaid  else 0,
            'payment_mode':        self.PaymentMode,
            'status':              self.PaymentStatus,
            'transaction_ref':     self.TransactionRef,
            'platform_fee':        float(self.PlatformFee)         if self.PlatformFee else 0,
            'freelancer_earning':  float(self.FreelancerEarning)   if self.FreelancerEarning else 0
        }
