from extensions import db
from models.course import Course  

class Student(db.Model):
    __tablename__ = 'students'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    course_id = db.Column(db.Integer, db.ForeignKey('courses.id'), nullable=False)
   # photo = db.Column(db.String(200), nullable=True)

    course = db.relationship('Course', back_populates='students')

    def __repr__(self):
        return f"<Student {self.name}, Email: {self.email}>"