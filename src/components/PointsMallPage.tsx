"use client";

interface PointsMallPageProps {
  showToast: (message: string, type?: string) => void;
}

const products = [
  { id: 1, name: "云端 GPU 算力卡 (10小时)", desc: "适用于高强度模型微调与训练", points: 500, icon: "⚡", category: "算力资源", bg: "linear-gradient(135deg, #FF9A9E, #FECFEF)" },
  { id: 2, name: "GPT-4o API 专属调用包", desc: "包含 1,000,000 Tokens 额度", points: 1200, icon: "🔑", category: "API 资源", bg: "linear-gradient(135deg, #A18CD1, #FBC2EB)" },
  { id: 3, name: "AI 绘画提示词高级词典", desc: "包含 5000+ 商业级 Midjourney 提示词", points: 300, icon: "🎨", category: "数字资产", bg: "linear-gradient(135deg, #84FAB0, #8FD3F4)" },
  { id: 4, name: "社群核心私董会门票", desc: "与顶尖 AI 创业者闭门交流机会", points: 2500, icon: "🎟️", category: "线下权益", bg: "linear-gradient(135deg, #FCCB90, #D57EEB)" },
  { id: 5, name: "专属定制化数字人模型", desc: "1V1 专业团队为您打造个人数字分身", points: 8000, icon: "🧑‍💻", category: "高级服务", bg: "linear-gradient(135deg, #E0C3FC, #8EC5FC)" },
  { id: 6, name: "OPC 平台月度 Pro 会员", desc: "解锁所有智能体与无限工作流节点", points: 800, icon: "👑", category: "平台权益", bg: "linear-gradient(135deg, #4FACFE, #00F2FE)" },
];

export default function PointsMallPage({ showToast }: PointsMallPageProps) {
  return (
    <div>
      <div className="main-header">
        <div>
          <h2>🎁 积分商城</h2>
          <p>将您的社区活跃度兑换为算力、资源与生态权益</p>
        </div>
        <div className="header-actions">
          <div style={{ display: "flex", alignItems: "center", gap: "12px", background: "rgba(108,92,231,0.1)", padding: "8px 16px", borderRadius: "12px", color: "#6C5CE7", fontWeight: "600" }}>
            <span>当前积分:</span>
            <span style={{ fontSize: "20px" }}>2,840</span>
          </div>
          <button className="header-btn primary" onClick={() => showToast("正在打开赚取积分任务列表", "info")}>
            🎯 赚取积分
          </button>
        </div>
      </div>

      <div className="content-area" style={{ paddingTop: 0 }}>
        {/* Banner */}
        <div style={{ marginBottom: "24px", background: "linear-gradient(90deg, #6C5CE7, #00CEC9)", borderRadius: "16px", padding: "32px 40px", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ fontSize: "24px", marginBottom: "8px" }}>春季创作者激励计划开启</h3>
            <p style={{ opacity: 0.9, fontSize: "14px" }}>发布优质教程或开源你的智能体，最高可获 10,000 积分奖励</p>
          </div>
          <button style={{ padding: "10px 24px", borderRadius: "8px", background: "white", color: "#6C5CE7", border: "none", fontWeight: "600", cursor: "pointer" }} onClick={() => showToast("已报名激励计划", "success")}>
            立即参与
          </button>
        </div>

        {/* 商品列表 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
          {products.map(prod => (
            <div key={prod.id} className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: 64, height: 64, borderRadius: "16px", background: prod.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", flexShrink: 0 }}>
                  {prod.icon}
                </div>
                <div>
                  <div style={{ fontSize: "12px", color: "#6C5CE7", background: "rgba(108,92,231,0.1)", padding: "2px 8px", borderRadius: "4px", display: "inline-block", marginBottom: "6px" }}>{prod.category}</div>
                  <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#2D3436" }}>{prod.name}</h3>
                </div>
              </div>
              <p style={{ fontSize: "13px", color: "#636E72", lineHeight: 1.5, flex: 1 }}>
                {prod.desc}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #F0F0F0", paddingTop: "16px", marginTop: "8px" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "4px", color: "#E17055", fontWeight: "bold" }}>
                  <span style={{ fontSize: "20px" }}>{prod.points}</span>
                  <span style={{ fontSize: "12px", fontWeight: "normal" }}>积分</span>
                </div>
                <button 
                  style={{ padding: "8px 20px", borderRadius: "8px", background: "#2D3436", color: "white", border: "none", fontWeight: "500", cursor: "pointer", fontSize: "13px" }}
                  onClick={() => showToast(`成功兑换：${prod.name}`, "success")}
                >
                  立即兑换
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}