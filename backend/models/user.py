from extensions import db
from datetime import datetime


class User(db.Model):
    __tablename__ = 'Users'

    UserID       = db.Column(db.Integer, primary_key=True, autoincrement=True)
    Email        = db.Column(db.String(255), unique=True, nullable=False)
    PasswordHash = db.Column(db.String(255), nullable=False)
    Role         = db.Column(db.Enum('host', 'client', 'freelancer'), nullable=False)
    IsActive     = db.Column(db.Boolean, default=True)
    CreatedAt    = db.Column(db.DateTime, default=datetime.utcnow)
    UpdatedAt    = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    client_profile     = db.relationship('Client',     back_populates='user', uselist=False)
    freelancer_profile = db.relationship('Freelancer', back_populates='user', uselist=False)
    notifications      = db.relationship('Notification', back_populates='user')

    def to_dict(self):
        return {
            'user_id':    self.UserID,
            'email':      self.Email,
            'role':       self.Role,
            'is_active':  self.IsActive,
            'created_at': self.CreatedAt.isoformat() if self.CreatedAt else None
        }
