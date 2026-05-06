from flask import Blueprint, jsonify
from models import Task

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