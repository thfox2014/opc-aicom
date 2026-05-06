from flask import Blueprint, jsonify
from models import HomeStat, QuickAction

home_bp = Blueprint('home', __name__)

@home_bp.route('/stats', methods=['GET'])
def get_stats():
    stats = HomeStat.query.all()
    return jsonify([
        {
            "icon": s.icon,
            "bg": s.bg,
            "value": s.value,
            "label": s.label,
            "change": s.change,
            "trend": s.trend
        } for s in stats
    ])

@home_bp.route('/quick-actions', methods=['GET'])
def get_quick_actions():
    actions = QuickAction.query.all()
    return jsonify([
        { "icon": a.icon, "label": a.label, "desc": a.desc }
        for a in actions
    ])
