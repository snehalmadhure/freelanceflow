from extensions import db
from datetime import datetime


class Task(db.Model):
    __tablename__ = 'Tasks'

    TaskID         = db.Column(db.Integer, primary_key=True, autoincrement=True)
    ProjectID      = db.Column(db.Integer, db.ForeignKey('Projects.ProjectID', ondelete='CASCADE'), nullable=False)
    AssignedTo     = db.Column(db.Integer, db.ForeignKey('Freelancers.FreelancerID', ondelete='SET NULL'))
    TaskTitle      = db.Column(db.String(255), nullable=False)
    Description    = db.Column(db.Text)
    Deadline       = db.Column(db.Date)
    Priority       = db.Column(db.Enum('low', 'medium', 'high', 'urgent'), default='medium')
    TaskStatus     = db.Column(
        db.Enum('pending_acceptance','accepted','rejected','in_progress',
                'submitted','approved','revision_requested'),
        default='pending_acceptance'
    )
    AttachmentURL  = db.Column(db.String(500))
    EstimatedHours = db.Column(db.Numeric(5, 2), default=0.00)
    CreatedAt      = db.Column(db.DateTime, default=datetime.utcnow)
    UpdatedAt      = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    project      = db.relationship('Project',     back_populates='tasks')
    freelancer   = db.relationship('Freelancer',  back_populates='tasks')
    timelogs     = db.relationship('TimeLog',     back_populates='task', cascade='all, delete-orphan')
    deliverables = db.relationship('Deliverable', back_populates='task', cascade='all, delete-orphan')
    acceptances  = db.relationship('TaskAcceptance', back_populates='task')

    def to_dict(self):
        return {
            'task_id':          self.TaskID,
            'project_id':       self.ProjectID,
            'assigned_to':      self.AssignedTo,
            'title':            self.TaskTitle,
            'description':      self.Description,
            'deadline':         self.Deadline.isoformat() if self.Deadline else None,
            'priority':         self.Priority,
            'status':           self.TaskStatus,
            'attachment_url':   self.AttachmentURL,
            'estimated_hours':  float(self.EstimatedHours) if self.EstimatedHours else 0,
            'created_at':       self.CreatedAt.isoformat() if self.CreatedAt else None,
            'project_title':    self.project.ProjectTitle   if self.project   else None,
            'freelancer_name':  self.freelancer.full_name   if self.freelancer else None
        }


class TaskAcceptance(db.Model):
    __tablename__ = 'TaskAcceptance'

    AcceptanceID = db.Column(db.Integer, primary_key=True, autoincrement=True)
    TaskID       = db.Column(db.Integer, db.ForeignKey('Tasks.TaskID', ondelete='CASCADE'), nullable=False)
    FreelancerID = db.Column(db.Integer, db.ForeignKey('Freelancers.FreelancerID', ondelete='CASCADE'), nullable=False)
    Action       = db.Column(db.Enum('accepted', 'rejected'), nullable=False)
    Message      = db.Column(db.Text)
    ActionAt     = db.Column(db.DateTime, default=datetime.utcnow)

    task       = db.relationship('Task', back_populates='acceptances')
    freelancer = db.relationship('Freelancer')

    def to_dict(self):
        return {
            'acceptance_id': self.AcceptanceID,
            'task_id':       self.TaskID,
            'freelancer_id': self.FreelancerID,
            'action':        self.Action,
            'message':       self.Message,
            'action_at':     self.ActionAt.isoformat() if self.ActionAt else None
        }
