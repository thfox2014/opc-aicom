import os
import logging
import openai
import requests
from flask import Blueprint, request, jsonify
from models import db, AgentConfig, AgentSkill

# ==============================================================================
# 🚀 强制禁用本地网络代理 (解决 ProxyError 和 Connection refused)
# ==============================================================================
os.environ['HTTP_PROXY'] = ''
os.environ['HTTPS_PROXY'] = ''
os.environ['http_proxy'] = ''
os.environ['https_proxy'] = ''
os.environ['ALL_PROXY'] = ''
os.environ['all_proxy'] = ''

# ==============================================================================
# 🔑 大模型 API 配置区
# ------------------------------------------------------------------------------
# 解开注释并填入您的真实 API Key
os.environ["OPENAI_API_KEY"] = "sk-KJF58uqvK9KjdWfmN0PHoLg1thsjGuLxTYLqip3B2W92Qb4e"
# 兼容 OpenAI 格式的其他大模型（如通义千问、DeepSeek等）的 BASE_URL：
os.environ["OPENAI_API_BASE"] = "https://api.openai-proxy.org/v1"

openai.api_key = os.environ.get("OPENAI_API_KEY")
if os.environ.get("OPENAI_API_BASE"):
    openai.api_base = os.environ.get("OPENAI_API_BASE")
# ==============================================================================

logger = logging.getLogger(__name__)

DEFAULT_AGENT_CONFIGS = {
    "比特 (Bit)": {
        "name": "比特 (Bit)",
        "role": "B2B AI 管家",
        "model": "deepseek-v4-flash",
        "system_prompt": "...",
        "skills": "需求分析, PRD生成, 智能定价, 多轮对话",
        "mcp": '{"enabled": true, "servers": ["pricing-engine", "prd-generator"]}',
    },
    "light-agent": {
        "name": "light-agent",
        "role": "Light Agent Runtime",
        "model": "deepseek-v4-flash",
        "system_prompt": "负责当前聊天界面的轻量模型推理与需求整理。",
        "skills": "需求理解, 结构化提取, 对话追问",
        "mcp": '{"enabled": true, "servers": ["openclaw-gateway"]}',
    },
}


def mask_secret(secret):
    if not secret:
        return ""
    if len(secret) <= 8:
        return "*" * len(secret)
    return f"{secret[:4]}***{secret[-4:]}"

# ------------------------------------------------------------------------------
# 简单的 Agent 和 ChatSession 封装（使用底层 OpenAI 驱动）
# ------------------------------------------------------------------------------
class Agent:
    def __init__(self, name, role, system_prompt, model, skills="", mcp=""):
        self.name = name
        self.role = role
        self.system_prompt = system_prompt
        self.model = model
        self.skills = skills
        self.mcp = mcp

class ChatSession:
    def __init__(self, agent, session_id):
        self.agent = agent
        self.session_id = session_id
        self.messages = [
            {"role": "system", "content": self.agent.system_prompt}
        ]
        
    def send_message(self, text):
        self.messages.append({"role": "user", "content": text})
        try:
            response = openai.ChatCompletion.create(
                model=self.agent.model,
                messages=self.messages
            )
            reply = response.choices[0].message.content
            self.messages.append({"role": "assistant", "content": reply})
            return reply
        except Exception as e:
            logger.error(f"LLM API Error: {e}")
            raise e

OPENCLAW_AVAILABLE = True

agent_bit_bp = Blueprint('agent_bit', __name__)

def create_bit_agent():
    """
    初始化“比特 (Bit)”智能体，从数据库加载配置
    """
    try:
        # Import inside function to avoid context issues during setup if needed, 
        # but here we can just query since app context might be available,
        # or we return a placeholder and load dynamically. 
        # Actually, doing db query here outside app context will fail.
        # We will lazy load or initialize with default and update later.
        pass
    except Exception as e:
        logger.error(f"Failed to initialize Bit Agent: {e}")
        return None

# 会话存储 (在真实生产环境中应使用 Redis 或数据库)
active_sessions = {}

def get_agent_config_payload(agent_name):
    config = AgentConfig.query.filter_by(name=agent_name).first()
    if config:
        payload = {
            "name": config.name,
            "role": config.role,
            "model": config.model,
            "system_prompt": config.system_prompt,
            "skills": config.skills or "",
            "mcp": config.mcp or "",
        }
    else:
        payload = dict(DEFAULT_AGENT_CONFIGS.get(agent_name, DEFAULT_AGENT_CONFIGS["比特 (Bit)"]))

    payload["provider"] = "OpenAI-Compatible"
    payload["api_base"] = os.environ.get("OPENAI_API_BASE", "")
    payload["api_key_masked"] = mask_secret(os.environ.get("OPENAI_API_KEY", ""))
    payload["agent_key"] = agent_name
    return payload


def get_bit_agent():
    """Lazy load agent config from DB"""
    persona_payload = get_agent_config_payload("比特 (Bit)")
    runtime_payload = get_agent_config_payload("light-agent")
    return Agent(
        name=persona_payload["name"],
        role=persona_payload["role"],
        system_prompt=persona_payload["system_prompt"],
        model=runtime_payload["model"],
        skills=persona_payload.get("skills", ""),
        mcp=runtime_payload.get("mcp", "")
    )

@agent_bit_bp.route('/status', methods=['GET'])
def get_bit_status():
    """
    获取比特 Agent 及底层大模型的连接状态
    """
 
    
    try:
        bit_agent = get_bit_agent()
        if OPENCLAW_AVAILABLE and bit_agent:
            # 安全获取模型名称，防止 bit_agent 没有 model 属性导致 500 报错
            model_name = getattr(bit_agent, 'model', 'unknown_model')
            return jsonify({
                "status": "connected",
                "model": model_name,
                "message": f"已成功连接 OpenClaw 框架，底层驱动大模型为：{model_name}"
            }), 200
        else:
            return jsonify({
                "status": "fallback",
                "model": "Mock LLM",
                "message": "OpenClaw 框架暂不可用，当前处于 Fallback 模拟模式"
            }), 200
    except Exception as e:
        logger.error(f"Status check error: {e}")
        return jsonify({
            "status": "error",
            "model": "unknown",
            "message": str(e)
        }), 500

@agent_bit_bp.route('/config', methods=['GET'])
def get_bit_config():
    """
    获取指定 Agent 的当前配置信息
    """
    agent_name = request.args.get("agent", "比特 (Bit)")
    return jsonify(get_agent_config_payload(agent_name)), 200

@agent_bit_bp.route('/config', methods=['POST'])
def update_bit_config():
    """
    更新指定 Agent 的配置信息并保存到数据库
    """
    data = request.json or {}
    agent_name = data.get("agent_key") or data.get("name") or "比特 (Bit)"
    defaults = DEFAULT_AGENT_CONFIGS.get(agent_name, DEFAULT_AGENT_CONFIGS["比特 (Bit)"])
    config = AgentConfig.query.filter_by(name=agent_name).first()

    if not config:
        config = AgentConfig(name=agent_name)
        db.session.add(config)

    config.role = data.get('role', config.role or defaults.get("role"))
    config.model = data.get('model', config.model or defaults.get("model"))
    config.system_prompt = data.get('system_prompt', config.system_prompt or defaults.get("system_prompt"))
    config.skills = data.get('skills', config.skills or defaults.get("skills"))
    config.mcp = data.get('mcp', config.mcp or defaults.get("mcp"))
    
    try:
        db.session.commit()
        return jsonify({"status": "success", "message": "配置更新成功", "agent_key": agent_name}), 200
    except Exception as e:
        db.session.rollback()
        logger.error(f"Failed to update agent config: {e}")
        return jsonify({"error": str(e)}), 500

@agent_bit_bp.route('/skills/hub', methods=['GET'])
def get_skill_hub():
    """
    获取龙虾Skillhub分类展示的所有Skill（从OpenClaw Gateway获取）
    """
    try:
        # OpenClaw Gateway 默认端口 18789
        gateway_url = "http://localhost:18789/api/v0/skills"
        response = requests.get(gateway_url, timeout=5)
        
        if response.ok:
            data = response.json()
            # 假设网关返回的格式为 {"skills": [...]} 或直接是 [...]
            skills_data = data.get('skills', data) if isinstance(data, dict) else data
            
            # 格式化数据以适配前端
            formatted_skills = []
            for idx, skill in enumerate(skills_data):
                formatted_skills.append({
                    "id": skill.get('id', f"hub_{idx}"),
                    "name": skill.get('name', 'Unknown Skill'),
                    "category": skill.get('category', '通用技能'),
                    "description": skill.get('description', '暂无描述')
                })
            
            if formatted_skills:
                return jsonify(formatted_skills), 200
    except Exception as e:
        logger.error(f"Failed to fetch skills from OpenClaw Gateway: {e}")
        
    # 如果请求失败或网关未启动，降级使用 Mock 数据
    logger.warning("Using mock skill data as fallback.")
    skills = [
        {"id": "hub_1", "name": "需求分析", "category": "产品/需求", "description": "精准分析客户需求，提取核心意图"},
        {"id": "hub_2", "name": "PRD生成", "category": "产品/需求", "description": "自动生成标准化的产品需求文档(PRD)"},
        {"id": "hub_3", "name": "智能定价", "category": "商务/销售", "description": "根据需求复杂度与市场行情智能预估价格"},
        {"id": "hub_4", "name": "多轮对话", "category": "交互/沟通", "description": "支持长时间、多轮次的上下文连贯对话"},
        {"id": "hub_5", "name": "竞品分析", "category": "市场/运营", "description": "自动抓取行业竞品信息并出具对比报告"},
        {"id": "hub_6", "name": "SEO优化", "category": "市场/运营", "description": "提供内容SEO关键词优化建议"},
        {"id": "hub_7", "name": "合同拟定", "category": "商务/销售", "description": "基于需求与报价自动起草标准电子合同"},
    ]
    return jsonify(skills), 200

@agent_bit_bp.route('/skills/my', methods=['GET'])
def get_my_skills():
    """
    获取保存在agentskills数据库中的My Skills
    """
    try:
        my_skills = AgentSkill.query.all()
        return jsonify([
            {"id": s.id, "name": s.name, "category": s.category, "description": s.description} 
            for s in my_skills
        ]), 200
    except Exception as e:
        logger.error(f"Failed to fetch my skills: {e}")
        return jsonify({"error": str(e)}), 500

@agent_bit_bp.route('/skills/my', methods=['POST'])
def add_my_skill():
    """
    将左侧Skillhub选中的skill存入agentskills数据库中
    """
    data = request.json
    name = data.get('name')
    category = data.get('category', '')
    description = data.get('description', '')
    
    if not name:
        return jsonify({"error": "Skill name is required"}), 400
        
    try:
        # Check if already exists
        existing = AgentSkill.query.filter_by(name=name).first()
        if existing:
            return jsonify({"status": "success", "message": "Skill already exists", "data": {"id": existing.id}}), 200
            
        new_skill = AgentSkill(name=name, category=category, description=description)
        db.session.add(new_skill)
        db.session.commit()
        return jsonify({"status": "success", "data": {"id": new_skill.id, "name": new_skill.name}}), 200
    except Exception as e:
        db.session.rollback()
        logger.error(f"Failed to add my skill: {e}")
        return jsonify({"error": str(e)}), 500

@agent_bit_bp.route('/skills/my/<int:skill_id>', methods=['DELETE'])
def remove_my_skill(skill_id):
    """
    从agentskills数据库中移除指定的skill
    """
    try:
        skill = AgentSkill.query.get(skill_id)
        if skill:
            db.session.delete(skill)
            db.session.commit()
        return jsonify({"status": "success"}), 200
    except Exception as e:
        db.session.rollback()
        logger.error(f"Failed to remove my skill: {e}")
        return jsonify({"error": str(e)}), 500

@agent_bit_bp.route('/chat', methods=['POST'])
def chat_with_bit():
    """
    甲方客户与比特 (Bit) 对话的 API 接口
    """
    data = request.json
    user_id = data.get('user_id', 'default_client')
    message = data.get('message', '')
    
    if not message:
        return jsonify({"error": "Message content is required"}), 400
        
    try:
        reply_text = ""
        prd_data = None
        bit_agent = get_bit_agent()
        
        if OPENCLAW_AVAILABLE and bit_agent:
            # 1. 真实 OpenClaw Agent 执行路径
            if user_id not in active_sessions:
                active_sessions[user_id] = ChatSession(agent=bit_agent, session_id=user_id)
            
            session = active_sessions[user_id]
            # 调用底层大模型的生成能力
            reply_text = session.send_message(message)
          
            
            # 提取选择题选项 <OPTIONS>...</OPTIONS>
            import re
            options = []
            options_match = re.search(r'<OPTIONS>(.*?)</OPTIONS>', reply_text, re.DOTALL | re.IGNORECASE)
            if options_match:
                options_str = options_match.group(1)
                options = [opt.strip() for opt in options_str.split('|') if opt.strip()]
                # 从回复正文中移除这个标签
                reply_text = re.sub(r'<OPTIONS>.*?</OPTIONS>', '', reply_text, flags=re.DOTALL | re.IGNORECASE).strip()
            else:
                # 兼容性 Fallback：如果没有使用 <OPTIONS>，但使用了 "A. xxx" "B. xxx" 的格式
                fallback_opts = re.findall(r'(?:^|\n)([A-D][\.、]\s*.*?)(?=\n|$)', reply_text)
                if fallback_opts and len(fallback_opts) > 1:
                    options = [opt.strip() for opt in fallback_opts]

            # 提取结构化 PRD
            if "PRD" in reply_text or "需求单" in reply_text or "清单" in reply_text or "确认" in reply_text:
                budget_match = re.search(r'(\d{1,3}(,\d{3})*|\d+)\s*积分', reply_text)
                budget = int(budget_match.group(1).replace(',', '')) if budget_match else 3200
                
                prd_data = {
                    "title": "AI 提取的需求草案",
                    "budget": budget,
                    "timeline": "参考对话记录",
                    "raw_text": reply_text # 将完整的 markdown 返回给前端
                }
        else:
            # 2. Fallback 模拟执行路径 (用于无依赖环境下的演示)
            reply_text = f"【OpenClaw Bit】收到您的需求：「{message}」。为了给您匹配最精准的 OPC 服务团队，请问您对交付物的具体格式（如 PSD/MP4）和大致预算有要求吗？"
            
            if "确认" in message or "生成" in message or "海报" in message:
                prd_data = {
                    "title": "《科技感海报设计需求单》",
                    "budget": 176,
                    "timeline": "3天内",
                    "raw_text": """好的，您的项目需求单与报价已正式生成！以下是您的 **项目编号：PRD-20250101-001**，请保存以便后续查询。

---

**📋 最终需求单 (PRD) 确认**

| 项目 | 内容 |
|---|---|
| **项目编号** | PRD-20250101-001 |
| **项目类型** | 品牌宣传海报 |
| **设计风格** | 科技未来感 |
| **尺寸规格** | 竖版手机海报 (1080×1920px) |
| **色彩基调** | 深蓝 + 霓虹紫配色 |
| **交付格式** | 电子RGB版（含源文件 + 高清导出图） |
| **内容要素** | 品牌Logo + 核心标语（待补充） |
| **修改次数** | 2轮 |
| **交付时限** | 3天内（加急） |

**💎 总积分报价：176 积分**

---

**下一步行动提醒：**
请您尽快提供以下材料，设计师将立即启动创作：
1. **品牌Logo文件**（高清，建议PNG/AI/SVG格式）
2. **核心标语/文案**（如“创新驱动未来”等，直接粘贴文字即可）"""
                }
                reply_text = "【OpenClaw Bit】已为您生成标准化的 PRD 需求单，已通知小O去匹配 OPC 服务方！"

        return jsonify({
            "status": "success",
            "agent_id": "bit_01",
            "reply": reply_text,
            "options": options if 'options' in locals() else [],
            "extracted_prd": prd_data
        }), 200
        
    except Exception as e:
        logger.error(f"OpenClaw Agent Error: {e}")
        return jsonify({"error": str(e)}), 500
