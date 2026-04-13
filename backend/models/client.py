from extensions import db
from datetime import datetime


class Client(db.Model):
    __tablename__ = 'Clients'

    ClientID    = db.Column(db.Integer, primary_key=True, autoincrement=True)
    UserID      = db.Column(db.Integer, db.ForeignKey('Users.UserID', ondelete='CASCADE'), nullable=False)
    FullName    = db.Column(db.String(255))
    CompanyName = db.Column(db.String(255))
    Phone       = db.Column(db.String(20))
    Address     = db.Column(db.Text)
    City        = db.Column(db.String(100))
    Country     = db.Column(db.String(100))
    ProfilePic  = db.Column(db.String(500))
    CreatedAt   = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    user     = db.relationship('User',    back_populates='client_profile')
    projects = db.relationship('Project', back_populates='client')
    invoices = db.relationship('Invoice', back_populates='client')
    reviews  = db.relationship('Review',  back_populates='client')

    def to_dict(self):
        return {
            'client_id':    self.ClientID,
            'user_id':      self.UserID,
            'full_name':    self.FullName,
            'company_name': self.CompanyName,
            'phone':        self.Phone,
            'city':         self.City,
            'country':      self.Country,
            'profile_pic':  self.ProfilePic,
            'email':        self.user.Email if self.user else None
        }
