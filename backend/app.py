from flask import Flask, jsonify
from flask_cors import CORS
from models import db

import logging

# 配置全局日志级别，将调试和错误信息输出到终端
logging.basicConfig(level=logging.DEBUG, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')

from api.my_opc import my_opc_bp
from api.home import home_bp
from api.community import community_bp
from api.task import task_bp
from api.resource import resource_bp
from api.matrix import matrix_bp
from api.agent_bit import agent_bit_bp

import os

app = Flask(__name__)
# 配置数据库 - 默认使用 SQLite
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'instance', 'opc_platform.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# 如果你想使用 MySQL，可以将上面的配置注释掉，并解开下面的注释并修改连接信息:
# app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://username:password@localhost/opc_db'

db.init_app(app)
with app.app_context():
    db.create_all()

# 允许跨域请求，方便与Next.js前端通信
CORS(app)

# 注册蓝图 (Blueprints)
app.register_blueprint(my_opc_bp, url_prefix='/api/my-opc')
app.register_blueprint(home_bp, url_prefix='/api/home')
app.register_blueprint(community_bp, url_prefix='/api/community')
app.register_blueprint(task_bp, url_prefix='/api/task')
app.register_blueprint(resource_bp, url_prefix='/api/resource')
app.register_blueprint(matrix_bp, url_prefix='/api/matrix')
app.register_blueprint(agent_bit_bp, url_prefix='/api/agent/bit')

@app.route('/api/health')
def health_check():
    return jsonify({
        "status": "ok", 
        "message": "OPC Platform Backend API is running"
    })

if __name__ == '__main__':
    # 默认运行在 5001 端口
    app.run(host='0.0.0.0', port=5001, debug=True)
