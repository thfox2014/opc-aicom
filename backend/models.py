from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

# ==========================================
# 1. 核心用户与资产模块 (Users & Assets)
# ==========================================
class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), nullable=False, unique=True)
    avatar = db.Column(db.String(200))
    role = db.Column(db.String(100), default="AIGC创作者")
    vip_level = db.Column(db.String(50), default="Standard")
    vip_days_left = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # 关联关系
    asset = db.relationship('UserAsset', backref='user', uselist=False, cascade="all, delete-orphan")
    tasks = db.relationship('Task', backref='user', lazy=True)
    orders = db.relationship('Order', backref='user', lazy=True)
    posts = db.relationship('Post', backref='author', lazy=True)

class UserAsset(db.Model):
    __tablename__ = 'user_assets'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    points = db.Column(db.Integer, default=0)
    coupons = db.Column(db.Integer, default=0)
    coupons_expiring = db.Column(db.Integer, default=0)
    compute_hours = db.Column(db.Integer, default=0)
    compute_gpu = db.Column(db.String(50), default="None")

# ==========================================
# 2. 业务与任务模块 (Business & Tasks)
# ==========================================
class Task(db.Model):
    __tablename__ = 'tasks'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    desc = db.Column(db.Text)
    budget = db.Column(db.String(50))
    type = db.Column(db.String(50))
    level = db.Column(db.String(50))
    urgent = db.Column(db.Boolean, default=False)
    applicants = db.Column(db.Integer, default=0)
    progress = db.Column(db.Integer, default=0) # 进度百分比 0-100
    status = db.Column(db.String(50), nullable=False) # e.g. "进行中", "待验收"
    deadline_str = db.Column(db.String(50)) # 冗余的显示字段，例如 "2天后"
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Resource(db.Model):
    __tablename__ = 'resources'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    owner = db.Column(db.String(100))
    category = db.Column(db.String(50))
    price_str = db.Column(db.String(50))
    price = db.Column(db.Integer)
    usage_count = db.Column(db.Integer, default=0)
    usage_str = db.Column(db.String(50))
    rating = db.Column(db.Float)
    desc = db.Column(db.Text)
    icon = db.Column(db.String(20))
    bg = db.Column(db.String(100))
    type = db.Column(db.String(20), default='ip') # 'ip' or 'generic'
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Order(db.Model):
    __tablename__ = 'orders'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    resource_id = db.Column(db.Integer, db.ForeignKey('resources.id'), nullable=True)
    amount = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(50), default="completed") # "completed", "pending"
    title = db.Column(db.String(200), nullable=True) # 可以保留做描述用
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Agent(db.Model):
    __tablename__ = 'agents'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    name = db.Column(db.String(100))
    status = db.Column(db.String(50), default="running") # "running", "stopped"

class AgentSkill(db.Model):
    __tablename__ = 'agentskills'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    category = db.Column(db.String(100))
    description = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class AgentConfig(db.Model):
    __tablename__ = 'agent_configs'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    role = db.Column(db.String(100))
    model = db.Column(db.String(100))
    system_prompt = db.Column(db.Text)
    skills = db.Column(db.Text) # e.g. "Python, SQL, React"
    mcp = db.Column(db.Text) # e.g. Model Context Protocol configurations

# ==========================================
# 3. 社区内容模块 (Community & Posts)
# ==========================================
class Post(db.Model):
    __tablename__ = 'posts'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    excerpt = db.Column(db.Text)
    tags = db.Column(db.String(500)) # JSON string array
    badge = db.Column(db.String(100), nullable=True) # e.g. "🔥 本周热帖"
    time_str = db.Column(db.String(50)) # e.g. "2小时前"
    views = db.Column(db.Integer, default=0)
    likes = db.Column(db.Integer, default=0)
    comments = db.Column(db.Integer, default=0)
    shares = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class ActivityLog(db.Model):
    __tablename__ = 'activity_logs'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)
    icon = db.Column(db.String(20))
    bg = db.Column(db.String(100))
    content_html = db.Column(db.Text)
    time_str = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# ==========================================
# 4. 系统配置与UI统计展示 (Config & UI Stats)
# ==========================================
class HomeStat(db.Model):
    # 依然保留一些大盘统计数据配置
    __tablename__ = 'home_stats'
    id = db.Column(db.Integer, primary_key=True)
    icon = db.Column(db.String(20))
    bg = db.Column(db.String(100))
    value = db.Column(db.String(50))
    label = db.Column(db.String(100))
    change = db.Column(db.String(100))
    trend = db.Column(db.String(20))

class QuickAction(db.Model):
    # 快捷操作入口配置
    __tablename__ = 'quick_actions'
    id = db.Column(db.Integer, primary_key=True)
    icon = db.Column(db.String(20))
    label = db.Column(db.String(100))
    desc = db.Column(db.String(200))