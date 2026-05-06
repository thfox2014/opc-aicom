from flask import Blueprint, jsonify
from models import db, User, Post, ActivityLog, UserAsset
import json

community_bp = Blueprint('community', __name__)

@community_bp.route('/posts', methods=['GET'])
def get_posts():
    # Query Posts with joined User to get author details
    posts = db.session.query(Post, User).join(User).order_by(Post.created_at.desc()).all()
    
    return jsonify([
        {
            "id": p.Post.id,
            "author": p.User.username,
            "avatar": p.User.avatar,
            "role": p.User.role,
            "badge": p.Post.badge,
            "time": p.Post.time_str,
            "title": p.Post.title,
            "excerpt": p.Post.excerpt,
            "tags": json.loads(p.Post.tags) if p.Post.tags else [],
            "likes": p.Post.likes,
            "comments": p.Post.comments,
            "shares": p.Post.shares,
            "liked": False # Since we don't have a Like table for user sessions, keeping it false
        } for p in posts
    ])

@community_bp.route('/leaderboard', methods=['GET'])
def get_leaderboard():
    # Dynamic Leaderboard: Rank users by their Asset points
    top_assets = db.session.query(UserAsset, User).join(User).order_by(UserAsset.points.desc()).limit(10).all()
    
    return jsonify([
        { 
            "rank": index + 1, 
            "name": a.User.username, 
            "points": a.UserAsset.points, 
            "avatar": a.User.avatar 
        }
        for index, a in enumerate(top_assets)
    ])

@community_bp.route('/activities', methods=['GET'])
def get_activities():
    activities = ActivityLog.query.order_by(ActivityLog.created_at.desc()).limit(10).all()
    return jsonify([
        { "icon": a.icon, "bg": a.bg, "text": a.content_html, "time": a.time_str }
        for a in activities
    ])