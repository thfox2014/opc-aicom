from flask import Blueprint, jsonify
from models import db, Resource, Order

resource_bp = Blueprint('resource', __name__)

@resource_bp.route('/ips', methods=['GET'])
def get_ip_resources():
    ips = Resource.query.filter_by(type='ip').all()
    return jsonify([{
        "id": r.id,
        "name": r.name,
        "owner": r.owner,
        "category": r.category,
        "price": r.price_str,
        "usage": r.usage_str,
        "rating": r.rating,
        "desc": r.desc,
        "icon": r.icon,
        "bg": r.bg
    } for r in ips])

@resource_bp.route('/generics', methods=['GET'])
def get_generic_resources():
    generics = Resource.query.filter_by(type='generic').all()
    return jsonify([{
        "id": r.id,
        "name": r.name,
        "owner": r.owner,
        "category": r.category,
        "price": r.price_str,
        "usage": r.usage_str,
        "rating": r.rating,
        "desc": r.desc,
        "icon": r.icon,
        "bg": r.bg
    } for r in generics])

@resource_bp.route('/transactions', methods=['GET'])
def get_transactions():
    # 查询关联了 Resource 的订单
    orders = db.session.query(Order, Resource).join(Resource, Order.resource_id == Resource.id).order_by(Order.created_at.desc()).limit(10).all()
    return jsonify([{
        "id": o.id,
        "title": r.name,
        "owner": r.owner,
        "price": r.price_str,
        "usage": r.usage_str,
        "icon": r.icon,
        "bg": r.bg,
        "time": o.created_at.strftime('%Y-%m-%d %H:%M')
    } for o, r in orders])