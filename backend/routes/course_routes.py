from flask import Blueprint, request, jsonify
from models import db
from models.course import Course

course_bp = Blueprint('course_bp', __name__)  # lowercase is standard for blueprint name

@course_bp.route("/", methods=["POST"])
def add_course():
    data = request.json

    # Input validation
    if not data.get('name') or not data.get('instructor'):
        return jsonify({"message": "Missing required fields"}), 400

    course = Course(
        name=data['name'],
        instructor=data['instructor']
    )

    try:
        db.session.add(course)
        db.session.commit()
        return jsonify({"message": "Course added successfully"}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"message": "Failed to add course", "error": str(e)}), 500

@course_bp.route("/", methods=["GET"])
def get_courses():
    try:
        courses = Course.query.all()
        return jsonify([{
            "id": c.id,
            "name": c.name,
            "instructor": c.instructor
        } for c in courses])
    except Exception as e:
        return jsonify({"message": "Failed to retrieve courses", "error": str(e)}), 500
