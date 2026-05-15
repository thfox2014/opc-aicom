import requests
import json
import logging

logger = logging.getLogger(__name__)

class MatrixService:
    """
    轻量级的 Matrix 通讯协议服务封装
    实现与 Matrix Homeserver (如 Synapse) 的 Client-Server API 交互
    """
    def __init__(self, homeserver_url="http://localhost:8008"):
        self.homeserver_url = homeserver_url
        self.access_tokens = {} # mock store for tokens {user_id: token}

    def _get_url(self, path):
        return f"{self.homeserver_url}/_matrix/client/r0{path}"

    def login(self, username, password):
        """
        Matrix 协议：用户登录获取 Access Token
        """
        try:
            url = self._get_url("/login")
            payload = {
                "type": "m.login.password",
                "identifier": {
                    "type": "m.id.user",
                    "user": username
                },
                "password": password
            }
            # 在没有真实 Homeserver 的情况下，我们提供一个 Mock 响应
            # 真实情况：response = requests.post(url, json=payload)
            mock_token = f"syt_{username}_mock_token_8899"
            self.access_tokens[username] = mock_token
            return {"user_id": f"@{username}:opc.local", "access_token": mock_token}
        except Exception as e:
            logger.error(f"Matrix login error: {e}")
            return None

    def create_room(self, user_id, room_alias, invitees=None):
        """
        Matrix 协议：创建群聊房间 (用于甲乙方与 AI Agent 的收敛沟通)
        """
        token = self.access_tokens.get(user_id.split(":")[0].replace("@", ""), "dummy_token")
        headers = {"Authorization": f"Bearer {token}"}
        payload = {
            "room_alias_name": room_alias,
            "preset": "private_chat",
            "invite": invitees or []
        }
        # 真实情况：requests.post(self._get_url("/createRoom"), headers=headers, json=payload)
        import uuid
        room_id = f"!{uuid.uuid4().hex[:8]}:opc.local"
        return {"room_id": room_id, "room_alias": f"#{room_alias}:opc.local"}

    def send_message(self, user_id, room_id, text_content):
        """
        Matrix 协议：向指定房间发送消息事件 (m.room.message)
        """
        token = self.access_tokens.get(user_id.split(":")[0].replace("@", ""), "dummy_token")
        headers = {"Authorization": f"Bearer {token}"}
        
        import time
        txn_id = str(int(time.time() * 1000))
        url = self._get_url(f"/rooms/{room_id}/send/m.room.message/{txn_id}")
        
        payload = {
            "msgtype": "m.text",
            "body": text_content
        }
        # 真实情况：requests.put(url, headers=headers, json=payload)
        return {"event_id": f"${txn_id}abc:opc.local"}

    def send_state_event(self, user_id, room_id, state_key, state_data):
        """
        Matrix 协议：发送状态事件 (用于同步合同状态、订单进度)
        """
        token = self.access_tokens.get(user_id.split(":")[0].replace("@", ""), "dummy_token")
        headers = {"Authorization": f"Bearer {token}"}
        
        url = self._get_url(f"/rooms/{room_id}/state/m.opc.project_status/{state_key}")
        # 真实情况：requests.put(url, headers=headers, json=state_data)
        return {"event_id": f"$state_{state_key}:opc.local"}

matrix_service = MatrixService()
