from flask import Blueprint, jsonify
from models import db, User, UserAsset, Task, Order, Post
from sqlalchemy import func
from datetime import datetime, timedelta

my_opc_bp = Blueprint('my_opc', __name__)

def get_current_user():
    return User.query.filter_by(username="SuperBuilder").first()

@my_opc_bp.route('/account', methods=['GET'])
def get_account():
    user = get_current_user()
    if not user or not user.asset:
        return jsonify({}), 404
        
    asset = user.asset
    # 模拟业务逻辑：每100积分抵扣1元
    discount = f"{(asset.points / 100):.2f}"
    
    return jsonify({
        "points": asset.points,
        "points_discount": discount,
        "coupons": asset.coupons,
        "coupons_expiring": asset.coupons_expiring,
        "compute_hours": asset.compute_hours,
        "compute_gpu": asset.compute_gpu,
        "vip_level": user.vip_level,
        "vip_days_left": user.vip_days_left
    })

@my_opc_bp.route('/tasks', methods=['GET'])
def get_tasks():
    user = get_current_user()
    tasks = Task.query.filter_by(user_id=user.id).all()
    return jsonify([
        { "title": t.title, "progress": f"{t.progress}%", "status": t.status, "deadline": t.deadline_str }
        for t in tasks
    ])

@my_opc_bp.route('/business', methods=['GET'])
def get_business():
    user = get_current_user()
    if not user:
        return jsonify({}), 404

    # 使用SQL聚合函数计算业务数据
    total_revenue = db.session.query(func.sum(Order.amount)).filter_by(user_id=user.id, status="completed").scalar() or 0.0
    pending_revenue = db.session.query(func.sum(Order.amount)).filter_by(user_id=user.id, status="pending").scalar() or 0.0
    total_orders = db.session.query(func.count(Order.id)).filter_by(user_id=user.id).scalar() or 0
    
    # 获取今日收益 (使用当前UTC日期作为比较基准)
    today = datetime.utcnow().date()
    today_revenue = db.session.query(func.sum(Order.amount)).filter(
        Order.user_id == user.id,
        Order.status == "completed",
        func.date(Order.created_at) == today
    ).scalar() or 0.0

    # 模拟转化率与客单价计算
    conversion_rate = "12.8%" # 实际上转化率需要有流量(PV)表支持，此处保留静态返回
    avg_order = (total_revenue / total_orders) if total_orders > 0 else 0.0
        
    return jsonify({
        "status": "全部正常运行",
        "running_count": 2, # 模拟正在运行的服务/Agent数量
        "total_revenue": f"{total_revenue:,.2f}",
        "today_revenue": f"{today_revenue:,.2f}",
        "total_orders": total_orders,
        "pending_settlement": f"{pending_revenue:,.2f}",
        "conversion_rate": conversion_rate,
        "avg_order_value": f"{avg_order:.2f}"
    })

@my_opc_bp.route('/posts', methods=['GET'])
def get_posts():
    user = get_current_user()
    posts = Post.query.filter_by(user_id=user.id).order_by(Post.created_at.desc()).limit(2).all()
    return jsonify([
        { "title": p.title, "views": p.views, "likes": p.likes, "comments": p.comments }
        for p in posts
    ])