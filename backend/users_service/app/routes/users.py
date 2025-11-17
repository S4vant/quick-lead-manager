from flask import Blueprint, request, jsonify
from app.services.user_service import UserService

bp = Blueprint("users", __name__)

@bp.post("/")
def create_user():
    data = request.json
    user = UserService.create_user(data)
    return jsonify(user), 201

@bp.get("/<int:user_id>")
def get_user(user_id):
    user = UserService.get_user(user_id)
    return jsonify(user)
