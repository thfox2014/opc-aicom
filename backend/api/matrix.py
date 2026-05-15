from flask import Blueprint, request, jsonify
from matrix_service import matrix_service

matrix_bp = Blueprint('matrix', __name__)

@matrix_bp.route('/login', methods=['POST'])
def login():
    """
    代理 Matrix 登录接口
    """
    data = request.json
    username = data.get('username')
    password = data.get('password')
    
    result = matrix_service.login(username, password)
    if result:
        return jsonify(result), 200
    return jsonify({"error": "Login failed"}), 401

@matrix_bp.route('/create_room', methods=['POST'])
def create_room():
    """
    创建一个 B2B 沟通房间，拉入甲方、乙方、比特(AI)、小O(AI)
    """
    data = request.json
    user_id = data.get('user_id')
    room_alias = data.get('room_alias', 'project_room')
    invitees = data.get('invitees', [])
    
    result = matrix_service.create_room(user_id, room_alias, invitees)
    return jsonify(result), 200

@matrix_bp.route('/send_message', methods=['POST'])
def send_message():
    """
    发送普通聊天消息
    """
    data = request.json
    user_id = data.get('user_id')
    room_id = data.get('room_id')
    content = data.get('content')
    
    result = matrix_service.send_message(user_id, room_id, content)
    return jsonify(result), 200

@matrix_bp.route('/sync_state', methods=['POST'])
def sync_state():
    """
    同步项目状态事件 (如合同签署进度) 到 Matrix 房间
    """
    data = request.json
    user_id = data.get('user_id')
    room_id = data.get('room_id')
    state_key = data.get('state_key') # e.g., 'contract_status'
    state_data = data.get('state_data') # e.g., {"signed": true}
    
    result = matrix_service.send_state_event(user_id, room_id, state_key, state_data)
    return jsonify(result), 200
