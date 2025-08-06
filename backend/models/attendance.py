from extensions import db
from datetime import date

class Attendance(db.Model):
    __tablename__ = 'attendance'

    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey('students.id'), nullable=False)
    date = db.Column(db.Date, default=date.today)
    status = db.Column(db.String(10), nullable=False)

    student = db.relationship('Student', backref='attendance_records')

    def __repr__(self):
        return f"<Attendance Student ID: {self.student_id}, Date: {self.date}, Status: {self.status}>"
