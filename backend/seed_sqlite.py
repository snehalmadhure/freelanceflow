import sys
from app import create_app
from extensions import db
from models.user import User
from models.client import Client
from models.freelancer import Freelancer
from models.project import Category, Project
from models.task import Task
from werkzeug.security import generate_password_hash

app = create_app('development')
with app.app_context():
    db.create_all()
    if User.query.count() == 0:
        # Create categories
        cat1 = Category(Name="Web Development")
        cat2 = Category(Name="Graphic Design")
        db.session.add_all([cat1, cat2])
        db.session.commit()

        # Admin
        admin = User(Email='admin@freelanceflow.com', PasswordHash=generate_password_hash('adminpassword'), Role='host', IsActive=True)
        db.session.add(admin)
        
        # Client
        client_u = User(Email='alice@techcorp.com', PasswordHash=generate_password_hash('password123'), Role='client', IsActive=True)
        db.session.add(client_u)
        db.session.commit()
        client = Client(UserID=client_u.UserID, FullName='Alice Client', CompanyName='Tech Corp')
        db.session.add(client)

        # Freelancer
        fl_u = User(Email='rahul.sharma@example.com', PasswordHash=generate_password_hash('password123'), Role='freelancer', IsActive=True)
        db.session.add(fl_u)
        db.session.commit()
        fl = Freelancer(UserID=fl_u.UserID, FirstName='Rahul', LastName='Freelancer', SkillSet='React, Python, UI Design', HourlyRate=1500, AverageRating=5.0)
        db.session.add(fl)
        
        db.session.commit()
        
        print("Done seeding SQLite!")
    else:
        print("Database already seeded.")
