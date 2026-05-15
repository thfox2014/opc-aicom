from flask import Blueprint, jsonify, request
from models import db, Task

task_bp = Blueprint('task', __name__)

@task_bp.route('/all', methods=['GET'])
def get_all_tasks():
    # 只返回公共任务大厅的数据，排除掉 "我的任务" 中的专属任务（如状态为"进行中", "待验收"的）
    # 或者直接过滤状态为 "招募中" 的任务
    tasks = Task.query.filter_by(status="招募中").order_by(Task.created_at.desc()).all()
    
    return jsonify([
        {
            "id": t.id,
            "title": t.title,
            "desc": t.desc,
            "budget": t.budget,
            "type": t.type,
            "level": t.level,
            "urgent": t.urgent,
            "applicants": t.applicants,
            "deadline": t.deadline_str
        } for t in tasks
    ])

@task_bp.route('/create', methods=['POST'])
def create_task():
    data = request.json
    try:
        # Default user_id to 1 (since we might not have a real user system in the mock)
        new_task = Task(
            user_id=data.get('user_id', 1),
            title=data.get('title', '未命名需求'),
            desc=data.get('desc', ''),
            budget=data.get('budget', '面议'),
            type=data.get('type', '其它'),
            level=data.get('level', '初级'),
            urgent=data.get('urgent', False),
            status="招募中",
            deadline_str=data.get('deadline_str', '待定')
        )
        db.session.add(new_task)
        db.session.commit()
        return jsonify({"status": "success", "message": "Task created successfully", "task_id": new_task.id}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"status": "error", "message": str(e)}), 500