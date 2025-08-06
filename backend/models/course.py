from extensions import db
class Course(db.Model):
    __tablename__ = 'courses'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    instructor = db.Column(db.String(100), nullable=False)

    students = db.relationship('Student', back_populates='course', cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Course {self.name} by {self.instructor}>"
