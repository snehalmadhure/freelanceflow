from extensions import db
from datetime import datetime


class Project(db.Model):
    __tablename__ = 'Projects'

    ProjectID     = db.Column(db.Integer, primary_key=True, autoincrement=True)
    ClientID      = db.Column(db.Integer, db.ForeignKey('Clients.ClientID', ondelete='CASCADE'), nullable=False)
    FreelancerID  = db.Column(db.Integer, db.ForeignKey('Freelancers.FreelancerID', ondelete='SET NULL'))
    CategoryID    = db.Column(db.Integer, db.ForeignKey('Categories.CategoryID', ondelete='SET NULL'))
    ProjectTitle  = db.Column(db.String(255), nullable=False)
    Description   = db.Column(db.Text)
    TotalBudget   = db.Column(db.Numeric(12, 2), default=0.00)
    ProjectStatus = db.Column(
        db.Enum('draft', 'open', 'in_progress', 'under_review', 'completed', 'cancelled'),
        default='draft'
    )
    StartDate  = db.Column(db.Date)
    EndDate    = db.Column(db.Date)
    CreatedAt  = db.Column(db.DateTime, default=datetime.utcnow)
    UpdatedAt  = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    client     = db.relationship('Client',     back_populates='projects')
    category   = db.relationship('Category',   back_populates='projects')
    tasks      = db.relationship('Task',        back_populates='project', cascade='all, delete-orphan')
    invoices   = db.relationship('Invoice',     back_populates='project')
    reviews    = db.relationship('Review',      back_populates='project')
    disputes   = db.relationship('Dispute',     back_populates='project')

    def to_dict(self):
        return {
            'project_id':     self.ProjectID,
            'client_id':      self.ClientID,
            'freelancer_id':  self.FreelancerID,
            'category_id':    self.CategoryID,
            'title':          self.ProjectTitle,
            'description':    self.Description,
            'budget':         float(self.TotalBudget) if self.TotalBudget else 0,
            'status':         self.ProjectStatus,
            'start_date':     self.StartDate.isoformat()  if self.StartDate  else None,
            'end_date':       self.EndDate.isoformat()    if self.EndDate    else None,
            'created_at':     self.CreatedAt.isoformat()  if self.CreatedAt  else None,
            'client_name':    self.client.FullName        if self.client     else None,
            'category_name':  self.category.Name          if self.category   else None,
            'task_count':     len(self.tasks)
        }


class Category(db.Model):
    __tablename__ = 'Categories'

    CategoryID = db.Column(db.Integer, primary_key=True, autoincrement=True)
    Name       = db.Column(db.String(100), nullable=False)
    Icon       = db.Column(db.String(100))
    CreatedAt  = db.Column(db.DateTime, default=datetime.utcnow)

    projects = db.relationship('Project', back_populates='category')

    def to_dict(self):
        return {'category_id': self.CategoryID, 'name': self.Name, 'icon': self.Icon}
