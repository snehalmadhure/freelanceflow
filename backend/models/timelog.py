from extensions import db
from datetime import datetime


class TimeLog(db.Model):
    __tablename__ = 'TimeLogs'

    TimeLogID   = db.Column(db.Integer, primary_key=True, autoincrement=True)
    TaskID      = db.Column(db.Integer, db.ForeignKey('Tasks.TaskID', ondelete='CASCADE'), nullable=False)
    FreelancerID= db.Column(db.Integer, db.ForeignKey('Freelancers.FreelancerID', ondelete='CASCADE'), nullable=False)
    WorkDate    = db.Column(db.Date, nullable=False)
    HoursWorked = db.Column(db.Numeric(5, 2), nullable=False)
    Notes       = db.Column(db.Text)
    LoggedAt    = db.Column(db.DateTime, default=datetime.utcnow)

    task       = db.relationship('Task',       back_populates='timelogs')
    freelancer = db.relationship('Freelancer', back_populates='timelogs')

    def to_dict(self):
        return {
            'timelog_id':   self.TimeLogID,
            'task_id':      self.TaskID,
            'freelancer_id':self.FreelancerID,
            'work_date':    self.WorkDate.isoformat() if self.WorkDate else None,
            'hours_worked': float(self.HoursWorked) if self.HoursWorked else 0,
            'notes':        self.Notes,
            'logged_at':    self.LoggedAt.isoformat() if self.LoggedAt else None,
            'task_title':   self.task.TaskTitle if self.task else None
        }


class Deliverable(db.Model):
    __tablename__ = 'Deliverables'

    DeliverableID  = db.Column(db.Integer, primary_key=True, autoincrement=True)
    TaskID         = db.Column(db.Integer, db.ForeignKey('Tasks.TaskID', ondelete='CASCADE'), nullable=False)
    FreelancerID   = db.Column(db.Integer, db.ForeignKey('Freelancers.FreelancerID', ondelete='CASCADE'), nullable=False)
    FileURL        = db.Column(db.String(500))
    FileName       = db.Column(db.String(255))
    Notes          = db.Column(db.Text)
    SubmittedAt    = db.Column(db.DateTime, default=datetime.utcnow)
    ReviewStatus   = db.Column(db.Enum('pending', 'approved', 'revision_requested'), default='pending')
    ClientFeedback = db.Column(db.Text)
    ReviewedAt     = db.Column(db.DateTime)

    task       = db.relationship('Task',       back_populates='deliverables')
    freelancer = db.relationship('Freelancer')

    def to_dict(self):
        return {
            'deliverable_id': self.DeliverableID,
            'task_id':        self.TaskID,
            'freelancer_id':  self.FreelancerID,
            'file_url':       self.FileURL,
            'file_name':      self.FileName,
            'notes':          self.Notes,
            'submitted_at':   self.SubmittedAt.isoformat() if self.SubmittedAt else None,
            'review_status':  self.ReviewStatus,
            'client_feedback':self.ClientFeedback,
            'reviewed_at':    self.ReviewedAt.isoformat() if self.ReviewedAt else None
        }
