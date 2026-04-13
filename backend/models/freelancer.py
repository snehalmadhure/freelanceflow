from extensions import db
from datetime import datetime


class Freelancer(db.Model):
    __tablename__ = 'Freelancers'

    FreelancerID  = db.Column(db.Integer, primary_key=True, autoincrement=True)
    UserID        = db.Column(db.Integer, db.ForeignKey('Users.UserID', ondelete='CASCADE'), nullable=False)
    FirstName     = db.Column(db.String(100))
    LastName      = db.Column(db.String(100))
    Phone         = db.Column(db.String(20))
    SkillSet      = db.Column(db.Text)          # Comma-separated skills
    HourlyRate    = db.Column(db.Numeric(10, 2), default=0.00)
    PaymentMethod = db.Column(db.Enum('bank', 'paypal', 'upi', 'crypto'), default='bank')
    Status        = db.Column(db.Enum('available', 'busy', 'unavailable'), default='available')
    Bio           = db.Column(db.Text)
    PortfolioURL  = db.Column(db.String(500))
    ProfilePic    = db.Column(db.String(500))
    JoinDate      = db.Column(db.Date)
    AverageRating = db.Column(db.Numeric(3, 2), default=0.00)
    TotalEarnings = db.Column(db.Numeric(12, 2), default=0.00)
    CreatedAt     = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    user      = db.relationship('User',    back_populates='freelancer_profile')
    tasks     = db.relationship('Task',    back_populates='freelancer')
    timelogs  = db.relationship('TimeLog', back_populates='freelancer')
    invoices  = db.relationship('Invoice', back_populates='freelancer')
    reviews   = db.relationship('Review',  back_populates='freelancer')

    @property
    def full_name(self):
        return f"{self.FirstName or ''} {self.LastName or ''}".strip()

    @property
    def skills_list(self):
        if self.SkillSet:
            return [s.strip() for s in self.SkillSet.split(',')]
        return []

    def to_dict(self, include_private=False):
        data = {
            'freelancer_id':  self.FreelancerID,
            'full_name':      self.full_name,
            'first_name':     self.FirstName,
            'last_name':      self.LastName,
            'skills':         self.skills_list,
            'hourly_rate':    float(self.HourlyRate) if self.HourlyRate else 0,
            'status':         self.Status,
            'bio':            self.Bio,
            'portfolio_url':  self.PortfolioURL,
            'profile_pic':    self.ProfilePic,
            'average_rating': float(self.AverageRating) if self.AverageRating else 0,
            'join_date':      self.JoinDate.isoformat() if self.JoinDate else None,
            'email':          self.user.Email if self.user else None
        }
        if include_private:
            data['total_earnings'] = float(self.TotalEarnings) if self.TotalEarnings else 0
            data['payment_method'] = self.PaymentMethod
            data['phone']          = self.Phone
        return data
