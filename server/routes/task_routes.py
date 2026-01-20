from flask import Blueprint, request, jsonify
from app import db
from models.task import Task
from flask_jwt_extended import jwt_required, get_jwt_identity

task_bp = Blueprint('tasks', __name__)

@task_bp.route('', methods=['GET'])
@jwt_required()
def get_tasks():
    user_id = int(get_jwt_identity())
    tasks = Task.query.filter_by(user_id=user_id).all()

    return jsonify([
        {
            "id": t.id,
            "title": t.title,
            "description": t.description,
            "status": t.status
        } for t in tasks
    ])


@task_bp.route('', methods=['POST'])
@jwt_required()
def create_task():
    user_id = int(get_jwt_identity())
    data = request.json

    task = Task(
        title=data['title'],
        description=data.get('description', ''),
        status='pending',
        user_id=user_id
    )

    db.session.add(task)
    db.session.commit()

    return jsonify(message="Task created"), 201


@task_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
def update_task(id):
    task = Task.query.get_or_404(id)
    data = request.json

    task.title = data.get('title', task.title)
    task.description = data.get('description', task.description)
    task.status = data.get('status', task.status)

    db.session.commit()
    return jsonify(message="Task updated")


@task_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_task(id):
    task = Task.query.get_or_404(id)
    db.session.delete(task)
    db.session.commit()
    return jsonify(message="Task deleted")

