"use client";

interface MyAgentPageProps {
  showToast: (message: string, type?: string) => void;
}

const agents = [
  { id: 1, name: "战略分析师", role: "行业洞察 / 数据扫描", status: "运行中", model: "GPT-4o", knowledge: "24篇研报", cost: "0.02 积分/次", avatar: "📊", color: "#6C5CE7" },
  { id: 2, name: "内容创作大师", role: "文章生成 / SEO", status: "空闲", model: "Claude-3.5", knowledge: "品牌语料库", cost: "0.05 积分/次", avatar: "✍️", color: "#FDCB6E" },
  { id: 3, name: "客服机器人", role: "用户答疑 / 售后", status: "运行中", model: "Llama-3-8B", knowledge: "FAQ v2.1", cost: "0.01 积分/次", avatar: "🎧", color: "#00CEC9" },
];

export default function MyAgentPage({ showToast }: MyAgentPageProps) {
  return (
    <div>
      <div className="main-header">
        <div>
          <h2>🤖 我的智能体</h2>
          <p>管理您的数字员工：配置模型、提示词与专有知识库</p>
        </div>
        <div className="header-actions">
          <button className="header-btn outline" onClick={() => showToast("正在打开技能商店", "info")}>
            🛒 技能商店
          </button>
          <button className="header-btn primary" onClick={() => showToast("进入智能体创建向导", "success")}>
            ➕ 唤醒新员工
          </button>
        </div>
      </div>

      <div className="content-area" style={{ paddingTop: 0 }}>
        {/* Agent 列表 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "24px" }}>
          {agents.map(agent => (
            <div key={agent.id} className="card" style={{ position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, width: "4px", height: "100%", background: agent.color }}></div>
              <div style={{ padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: 48, height: 48, borderRadius: "12px", background: `linear-gradient(135deg, ${agent.color}22, ${agent.color}44)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>
                      {agent.avatar}
                    </div>
                    <div>
                      <h3 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "4px" }}>{agent.name}</h3>
                      <div style={{ fontSize: "12px", color: "#636E72" }}>{agent.role}</div>
                    </div>
                  </div>
                  <div style={{ 
                    fontSize: "12px", 
                    padding: "4px 8px", 
                    borderRadius: "6px", 
                    background: agent.status === "运行中" ? "rgba(0,184,148,0.1)" : "rgba(99,110,114,0.1)", 
                    color: agent.status === "运行中" ? "#00B894" : "#636E72" 
                  }}>
                    {agent.status}
                  </div>
                </div>

                <div style={{ background: "#F8F9FA", borderRadius: "8px", padding: "12px", marginBottom: "16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  <div>
                    <div style={{ fontSize: "11px", color: "#A0AEC0", marginBottom: "2px" }}>驱动模型</div>
                    <div style={{ fontSize: "13px", fontWeight: "500" }}>{agent.model}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: "11px", color: "#A0AEC0", marginBottom: "2px" }}>挂载知识库</div>
                    <div style={{ fontSize: "13px", fontWeight: "500", display: "flex", alignItems: "center", gap: "4px" }}>
                      <span style={{ color: agent.color }}>📚</span> {agent.knowledge}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: "12px", color: "#A0AEC0" }}>消耗: {agent.cost}</div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid #E2E8F0", background: "white", fontSize: "13px", cursor: "pointer", color: "#2D3436" }} onClick={() => showToast("正在打开配置面板", "info")}>
                      配置
                    </button>
                    <button style={{ padding: "6px 12px", borderRadius: "6px", border: "none", background: `${agent.color}15`, color: agent.color, fontSize: "13px", fontWeight: "500", cursor: "pointer" }} onClick={() => showToast("开始调试对话", "success")}>
                      调试
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* 新增卡片占位 */}
          <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "220px", border: "2px dashed #E2E8F0", background: "transparent", cursor: "pointer", boxShadow: "none" }} onClick={() => showToast("打开角色模板库", "info")}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#F8F9FA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", color: "#A0AEC0", marginBottom: "12px" }}>➕</div>
            <div style={{ fontSize: "15px", fontWeight: "500", color: "#2D3436", marginBottom: "4px" }}>招募新员工</div>
            <div style={{ fontSize: "12px", color: "#A0AEC0" }}>从人才市场选择或从零训练</div>
          </div>
        </div>
      </div>
    </div>
  );
}