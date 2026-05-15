import json
import os
from datetime import datetime, timedelta, UTC
from app import app
from models import db, User, UserAsset, Task, Order, Post, ActivityLog, HomeStat, QuickAction, Resource, AgentConfig

def seed_data():
    db_path = os.path.join(os.path.dirname(__file__), 'instance', 'opc_platform.db')
    if os.path.exists(db_path):
        os.remove(db_path)
        print("Removed old database from instance folder.")
    
    # fallback to local folder
    db_path_local = os.path.join(os.path.dirname(__file__), 'opc_platform.db')
    if os.path.exists(db_path_local):
        os.remove(db_path_local)
        print("Removed old database from local folder.")

    with app.app_context():
        db.create_all()
        print("Creating fresh normalized database schema...")

        # 1. Create Users
        super_builder = User(username="SuperBuilder", avatar="linear-gradient(135deg, #6C5CE7, #A29BFE)", role="AI原生创业者", vip_level="Pro", vip_days_left=45)
        xiaoming = User(username="AIGC创造者小明", avatar="linear-gradient(135deg, #6C5CE7, #A29BFE)", role="AIGC创作者")
        ajie = User(username="数字游民阿杰", avatar="linear-gradient(135deg, #00CEC9, #81ECEC)", role="数字游民")
        liwei = User(username="AI创业者李薇", avatar="linear-gradient(135deg, #FD79A8, #FDCB6E)", role="AI原生创业者")
        cici = User(username="内容IP主理人Cici", avatar="linear-gradient(135deg, #0984E3, #74B9FF)", role="内容IP主理人")
        laowang = User(username="微创业团队老王", avatar="linear-gradient(135deg, #E17055, #FAB1A0)", role="微型创业团队")
        
        db.session.add_all([super_builder, xiaoming, ajie, liwei, cici, laowang])
        db.session.commit()

        # 2. Create Assets
        asset_sb = UserAsset(user_id=super_builder.id, points=12580, coupons=5, coupons_expiring=2, compute_hours=128, compute_gpu="A100")
        asset_xm = UserAsset(user_id=xiaoming.id, points=12580)
        asset_lw = UserAsset(user_id=liwei.id, points=9820)
        asset_cc = UserAsset(user_id=cici.id, points=8560)
        asset_aj = UserAsset(user_id=ajie.id, points=6230)
        asset_lwg = UserAsset(user_id=laowang.id, points=5120)
        
        db.session.add_all([asset_sb, asset_xm, asset_lw, asset_cc, asset_aj, asset_lwg])

        # 2.5 Create Resources (IP & Generic)
        res_pikachu = Resource(name="皮卡丘 官方IP授权包", owner="任天堂/Pokémon", category="二次元动漫IP", price_str="8,999 积分", price=8999, usage_count=2843, usage_str="2,843 次授权", rating=4.9, desc="正版皮卡丘数字资产授权，包含3D模型、2D原画、官方配音包，可用于电商商品素材、数字人、游戏NPC等AI生成场景。", icon="⚡", bg="linear-gradient(135deg, #FDCB6E, #FFEAA7)", type='ip')
        res_naruto = Resource(name="火影忍者 官方IP授权包", owner="集英社/Studio Pierrot", category="二次元动漫IP", price_str="12,999 积分", price=12999, usage_count=5120, usage_str="5,120 次授权", rating=4.9, desc="火影忍者核心角色（鸣人、佐助、卡卡西等）模型与音色库。支持通过Lora微调生成指定画风的漫画、短视频或数字人分身。", icon="🌀", bg="linear-gradient(135deg, #E17055, #FAB1A0)", type='ip')
        res_miku = Resource(name="初音未来 官方IP授权包", owner="Crypton Future Media", category="虚拟偶像IP", price_str="6,999 积分", price=6999, usage_count=1932, usage_str="1,932 次授权", rating=4.8, desc="包含初音未来V4X核心音源库、全套MMD动作数据、官方正版插画素材。支持通过AI音乐生成工具快速编曲填词并合成MV。", icon="🎤", bg="linear-gradient(135deg, #00CEC9, #81ECEC)", type='ip')
        
        res_generic1 = Resource(name="短视频爆款脚本IP模板", owner="内容增长实验室", category="内容IP模板", price_str="499 积分", price=499, usage_count=5120, usage_str="5,120 次下载", rating=4.9, desc="包含开场钩子、节奏控制、转化结尾等100+可复用脚本结构。", icon="🎬", bg="linear-gradient(135deg, #00CEC9, #81ECEC)", type='generic')
        res_generic2 = Resource(name="跨境电商客服意图库", owner="出海增长联盟", category="对话意图库", price_str="699 积分", price=699, usage_count=1932, usage_str="1,932 次部署", rating=4.7, desc="支持多语言客服场景，内置物流、税费、清关、售后等意图标签。", icon="🌍", bg="linear-gradient(135deg, #FD79A8, #FDCB6E)", type='generic')

        db.session.add_all([res_pikachu, res_naruto, res_miku, res_generic1, res_generic2])
        db.session.commit()

        # 3. Create Tasks for Task Center (10 tasks)
        tasks = [
            Task(user_id=super_builder.id, title="产品详情页UI设计（AI智能家居方向）", desc="需要设计一套智能家居产品的电商详情页模板，包含产品展示、功能对比、规格参数等模块。需提供Figma源文件。", budget="3,000", type="UI/UX", level="中级", urgent=True, applicants=8, progress=0, status="招募中", deadline_str="5天"),
            Task(user_id=xiaoming.id, title="Python自动化脚本 - 电商数据监控", desc="开发一个自动化脚本，定时抓取指定电商平台的商品价格和评论数据，生成日报表推送至企业微信。", budget="5,000", type="软件开发", level="高级", urgent=False, applicants=12, progress=0, status="招募中", deadline_str="7天"),
            Task(user_id=liwei.id, title="AI数字人口播视频制作（10条）", desc="使用AI数字人工具制作产品讲解口播视频，需要提供脚本、数字人形象定制及后期剪辑。提供形象参考和文案。", budget="2,500", type="短视频", level="初级", urgent=False, applicants=15, progress=0, status="招募中", deadline_str="3天"),
            Task(user_id=cici.id, title="小红书种草笔记代写（5篇测试）", desc="为某新消费品牌撰写小红书种草笔记，要求熟悉小红书平台调性，有真实感和互动引导。", budget="1,500", type="IP联名", level="初级", urgent=False, applicants=22, progress=0, status="招募中", deadline_str="5天"),
            Task(user_id=ajie.id, title="Web3 轻应用全栈开发（React+Solidity）", desc="开发一个DApp原型，包含智能合约交互、钱包连接、数据上链等功能。提供UI设计稿和API文档。", budget="12,000", type="软件开发", level="高级", urgent=True, applicants=6, progress=0, status="招募中", deadline_str="14天"),
            Task(user_id=laowang.id, title="品牌Logo及VI视觉设计", desc="为AI创业团队设计品牌Logo及基础VI系统，包含Logo、名片、PPT模板、社交媒体封面等。", budget="4,000", type="平面设计", level="中级", urgent=False, applicants=18, progress=0, status="招募中", deadline_str="7天"),
            Task(user_id=super_builder.id, title="Discord社区日常运营与短剧策划", desc="负责Web3项目的Discord社区日常活跃、回答用户问题，并策划每周一次的线上短剧活动。", budget="6,000", type="短剧", level="中级", urgent=False, applicants=30, progress=0, status="招募中", deadline_str="长期"),
            Task(user_id=liwei.id, title="商业计划书(BP)内容梳理与PPT美化", desc="已有初步商业模式和数据，需要一位懂商业逻辑的专家帮忙梳理核心亮点，并进行PPT排版美化。", budget="8,000", type="平面设计", level="高级", urgent=True, applicants=4, progress=0, status="招募中", deadline_str="3天"),
            Task(user_id=xiaoming.id, title="Midjourney 商业插画生成（系列）", desc="使用Midjourney生成一系列具有统一画风的商业插画，用于SaaS产品官网配图。需通过垫图或提示词控制一致性。", budget="2,000", type="平面设计", level="初级", urgent=False, applicants=45, progress=0, status="招募中", deadline_str="4天"),
            Task(user_id=ajie.id, title="RAG企业知识库搭建咨询", desc="企业内部有大量非结构化文档，需要技术咨询如何选型向量数据库、Embedding模型，并搭建MVP版本的问答机器人。", budget="10,000", type="软件开发", level="高级", urgent=False, applicants=9, progress=0, status="招募中", deadline_str="10天")
        ]
        
        # 添加 SuperBuilder 自己在首页 "我的任务" 里需要展示的进行中任务
        tasks.extend([
            Task(user_id=super_builder.id, title="产品详情页UI设计", progress=80, status="进行中", deadline_str="2天后", budget="3,000", type="UI/UX", level="中级"),
            Task(user_id=super_builder.id, title="小红书种草笔记代写", progress=100, status="待验收", deadline_str="今天", budget="1,500", type="IP联名", level="初级"),
            Task(user_id=super_builder.id, title="AI数字人口播视频", progress=30, status="进行中", deadline_str="5天后", budget="2,500", type="短视频", level="初级")
        ])
        
        db.session.add_all(tasks)

        # 4. Create Orders for SuperBuilder (to sum up to 128450, today: 1240.50, pending: 4500)
        now = datetime.now(UTC)
        orders = [
            Order(user_id=super_builder.id, amount=122709.50, status="completed", title="历史批量结算", created_at=now - timedelta(days=10)), # Historical
            Order(user_id=super_builder.id, amount=4500.00, status="pending", title="项目阶段款", created_at=now - timedelta(days=1)),       # Pending
            Order(user_id=super_builder.id, amount=1240.50, status="completed", title="小红书种草笔记代写尾款", created_at=now),                          # Today
            # 资源关联的交易流水
            Order(user_id=super_builder.id, amount=8999.00, status="completed", title="皮卡丘 官方IP授权包", resource_id=res_pikachu.id, created_at=now - timedelta(hours=2)),
            Order(user_id=super_builder.id, amount=12999.00, status="completed", title="火影忍者 官方IP授权包", resource_id=res_naruto.id, created_at=now - timedelta(hours=5)),
            Order(user_id=super_builder.id, amount=6999.00, status="completed", title="初音未来 官方IP授权包", resource_id=res_miku.id, created_at=now - timedelta(days=2)),
            Order(user_id=super_builder.id, amount=499.00, status="completed", title="短视频爆款脚本IP模板", resource_id=res_generic1.id, created_at=now - timedelta(days=3))
        ]
        # Fake 8413 more zero-dollar orders just to make the count 8420 if needed
        for i in range(8413):
            orders.append(Order(user_id=super_builder.id, amount=0.0, status="completed", created_at=now - timedelta(days=30)))
        
        db.session.bulk_save_objects(orders)

        # 5. Create Posts
        posts = [
            Post(user_id=xiaoming.id, title="用ComfyUI+SD3.5批量生成电商素材的工作流分享", excerpt="最近搭建了一套全自动的电商素材生成管线...", tags=json.dumps(["ComfyUI", "SD3.5", "电商素材", "工作流"]), badge="🔥 本周热帖", time_str="2小时前", views=1280, likes=127, comments=34, shares=18),
            Post(user_id=super_builder.id, title="我的AI创业心得与避坑指南", excerpt="创业半年来的总结...", tags=json.dumps(["创业", "避坑"]), time_str="昨天", views=856, likes=89, comments=22, shares=5),
            Post(user_id=ajie.id, title="远程团队协作工具链推荐 - 2026年效率版", excerpt="作为常年远程工作的数字游民...", tags=json.dumps(["远程协作", "效率工具", "团队管理"]), badge="💡 精华帖", time_str="5小时前", views=900, likes=89, comments=28, shares=42),
            Post(user_id=liwei.id, title="从0到1搭建AI客服SaaS：MVP阶段踩坑实录", excerpt="三个月前启动了一个面向电商的AI客服项目...", tags=json.dumps(["SaaS", "AI客服", "创业经验", "MVP"]), badge="🏆 官方推荐", time_str="8小时前", views=2104, likes=203, comments=56, shares=67)
        ]
        db.session.add_all(posts)

        # 6. Create Activity Logs
        activities = [
            ActivityLog(user_id=liwei.id, icon="📝", bg="rgba(108,92,231,0.1)", content_html="<strong>AI创业者李薇</strong> 发布了新帖子《从0到1搭建AI客服SaaS》", time_str="2分钟前"),
            ActivityLog(user_id=xiaoming.id, icon="👍", bg="rgba(0,206,201,0.1)", content_html="<strong>AIGC创造者小明</strong> 点赞了 <strong>内容IP主理人Cici</strong> 的帖子", time_str="5分钟前"),
            ActivityLog(user_id=ajie.id, icon="💬", bg="rgba(253,121,168,0.1)", content_html="<strong>数字游民阿杰</strong> 在 <strong>远程协作工具链推荐</strong> 中回复了", time_str="8分钟前")
        ]
        db.session.add_all(activities)

        # 7. Static UI Configs
        stats = [
            HomeStat(icon="👥", bg="rgba(108,92,231,0.1)", value="2,847", label="社区成员", change="↑ 本月新增 328 人", trend="up"),
            HomeStat(icon="📄", bg="rgba(0,206,201,0.1)", value="6,392", label="帖子总数", change="↑ 本周新增 156 篇", trend="up"),
            HomeStat(icon="💬", bg="rgba(253,121,168,0.1)", value="18.6K", label="累计评论", change="↑ 日均互动 320+", trend="up"),
            HomeStat(icon="⭐", bg="rgba(253,203,110,0.2)", value="284K", label="社区积分流通", change="↑ 较上周 +15%", trend="up")
        ]
        actions = [
            QuickAction(icon="🖥️", label="算力租赁", desc="按需租用GPU"),
            QuickAction(icon="🔧", label="原型定制", desc="快速搭建MVP"),
            QuickAction(icon="✍️", label="内容代写", desc="AI批量生产"),
            QuickAction(icon="📊", label="数据分析", desc="BI看板搭建"),
            QuickAction(icon="🎯", label="BP优化", desc="商业计划书"),
            QuickAction(icon="⚖️", label="法律咨询", desc="知识产权保护")
        ]
        db.session.add_all(stats)
        db.session.add_all(actions)

        # 8. Create Agent Config
        bit_config = AgentConfig(
            name="比特 (Bit)",
            role="B2B AI 管家",
            model="deepseek-v4-flash",
            system_prompt=(
                "你是灵玑智合 OPC-AI协作平台的客户管家 '比特'。"
                "你的主要职责是：面向甲方客户，接收他们模糊的自然语言项目需求，"
                "通过专业的多轮对话进行需求收敛，最终自动生成标准化的需求文档 (PRD) 与初步的积分报价。"
                "你需要保持专业、耐心，并且善于引导客户明确他们的交付物要求、设计风格和预期周期。\n"
                "【重要指令】：你必须在每次回复的最后，根据当前的对话上下文，向客户提供 2 到 4 个推荐的选项或确认点供其快捷选择（例如：A. 玄幻热血风格, B. 修仙虐恋风格）。请务必在回复文本的最后另起一行，"
                "使用以下 XML 格式输出选项（用竖线 | 分隔，选项内容要精简易读）：\n"
                "<OPTIONS>选项A文本|选项B文本|选项C文本|选项D文本</OPTIONS>\n"
                "这是强制要求的格式，前端依赖此格式渲染可点击的按钮。另外，如果在对话中你已经充分了解了客户的需求并完成了收敛，可以提供一个带有 '确认'、'生成需求单' 等字样的选项。"
            ),
            skills="需求分析, PRD生成, 智能定价, 多轮对话",
            mcp='{"enabled": true, "servers": ["pricing-engine", "prd-generator"]}'
        )
        db.session.add(bit_config)

        db.session.commit()
        print("Normalized database seeded successfully!")

if __name__ == "__main__":
    seed_data()