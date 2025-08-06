
from flask import Blueprint, request, jsonify
from extensions import db
from models.user_auth_model import User  
from flask_jwt_extended import create_access_token

auth_bp = Blueprint('auth_bp', __name__)

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.json

    if not data.get('username') or not data.get('password'):
        return jsonify({"message": "Username and password are required"}), 400

 
    if User.query.filter_by(username=data['username']).first():
        return jsonify({"message": "User already exists"}), 409


    new_user = User(username=data['username'])
    new_user.set_password(data['password'])

    try:
        db.session.add(new_user)
        db.session.commit()
        return jsonify({"message": "User registered successfully"}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"message": "Registration failed", "error": str(e)}), 500


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json

    if not data.get('username') or not data.get('password'):
        return jsonify({"message": "Username and password are required"}), 400

    user = User.query.filter_by(username=data['username']).first()

    
    if user and user.check_password(data['password']):
        access_token = create_access_token(identity=user.username)
        return jsonify({"token": access_token})
    else:
        return jsonify({"message": "Invalid credentials"}), 401
