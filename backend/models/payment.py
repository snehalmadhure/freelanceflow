from extensions import db
from datetime import datetime


class Review(db.Model):
    __tablename__ = 'Reviews'

    ReviewID     = db.Column(db.Integer, primary_key=True, autoincrement=True)
    ProjectID    = db.Column(db.Integer, db.ForeignKey('Projects.ProjectID', ondelete='CASCADE'), nullable=False)
    ClientID     = db.Column(db.Integer, db.ForeignKey('Clients.ClientID', ondelete='CASCADE'), nullable=False)
    FreelancerID = db.Column(db.Integer, db.ForeignKey('Freelancers.FreelancerID', ondelete='CASCADE'), nullable=False)
    Rating       = db.Column(db.Integer, nullable=False)
    Comment      = db.Column(db.Text)
    CreatedAt    = db.Column(db.DateTime, default=datetime.utcnow)

    project    = db.relationship('Project',    back_populates='reviews')
    client     = db.relationship('Client',    back_populates='reviews')
    freelancer = db.relationship('Freelancer', back_populates='reviews')

    def to_dict(self):
        return {
            'review_id':      self.ReviewID,
            'project_id':     self.ProjectID,
            'client_id':      self.ClientID,
            'freelancer_id':  self.FreelancerID,
            'rating':         self.Rating,
            'comment':        self.Comment,
            'created_at':     self.CreatedAt.isoformat() if self.CreatedAt else None,
            'client_name':    self.client.FullName        if self.client    else None,
            'project_title':  self.project.ProjectTitle   if self.project   else None
        }


class Notification(db.Model):
    __tablename__ = 'Notifications'

    NotifID   = db.Column(db.Integer, primary_key=True, autoincrement=True)
    UserID    = db.Column(db.Integer, db.ForeignKey('Users.UserID', ondelete='CASCADE'), nullable=False)
    Title     = db.Column(db.String(255), nullable=False)
    Message   = db.Column(db.Text)
    IsRead    = db.Column(db.Boolean, default=False)
    Type      = db.Column(db.Enum(
        'task_assigned','task_accepted','task_rejected','deliverable_submitted',
        'revision_requested','work_approved','payment','review','system'
    ), nullable=False)
    RefID     = db.Column(db.Integer)
    RefType   = db.Column(db.String(50))
    CreatedAt = db.Column(db.DateTime, default=datetime.utcnow)

    user = db.relationship('User', back_populates='notifications')

    def to_dict(self):
        return {
            'notif_id':   self.NotifID,
            'user_id':    self.UserID,
            'title':      self.Title,
            'message':    self.Message,
            'is_read':    self.IsRead,
            'type':       self.Type,
            'ref_id':     self.RefID,
            'ref_type':   self.RefType,
            'created_at': self.CreatedAt.isoformat() if self.CreatedAt else None
        }


class Dispute(db.Model):
    __tablename__ = 'Disputes'

    DisputeID  = db.Column(db.Integer, primary_key=True, autoincrement=True)
    ProjectID  = db.Column(db.Integer, db.ForeignKey('Projects.ProjectID', ondelete='CASCADE'), nullable=False)
    RaisedBy   = db.Column(db.Integer, db.ForeignKey('Users.UserID', ondelete='CASCADE'), nullable=False)
    Reason     = db.Column(db.Text, nullable=False)
    Status     = db.Column(db.Enum('open','under_review','resolved','closed'), default='open')
    Resolution = db.Column(db.Text)
    ResolvedBy = db.Column(db.Integer, db.ForeignKey('Users.UserID', ondelete='SET NULL'))
    CreatedAt  = db.Column(db.DateTime, default=datetime.utcnow)
    ResolvedAt = db.Column(db.DateTime)

    project = db.relationship('Project', back_populates='disputes')

    def to_dict(self):
        return {
            'dispute_id': self.DisputeID,
            'project_id': self.ProjectID,
            'raised_by':  self.RaisedBy,
            'reason':     self.Reason,
            'status':     self.Status,
            'resolution': self.Resolution,
            'created_at': self.CreatedAt.isoformat() if self.CreatedAt else None,
            'resolved_at':self.ResolvedAt.isoformat() if self.ResolvedAt else None
        }
