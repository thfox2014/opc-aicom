"use client";

interface MyWorkflowPageProps {
  showToast: (message: string, type?: string) => void;
}

const workflows = [
  { id: 1, name: "竞品月度监控与分析", trigger: "定时任务 (每月1号)", status: "已启用", nodes: ["网页搜索", "数据清洗", "战略分析师", "生成报告", "邮件发送"], color: "#6C5CE7" },
  { id: 2, name: "客户周报自动生成", trigger: "定时任务 (每周五)", status: "已启用", nodes: ["CRM拉取", "数据分析师", "生成图表", "内容创作", "飞书同步"], color: "#00B894" },
  { id: 3, name: "热门话题自动分发", trigger: "Webhook (外部触发)", status: "已停用", nodes: ["RSS订阅", "内容创作师", "排版设计", "多平台分发"], color: "#FDCB6E" },
];

export default function MyWorkflowPage({ showToast }: MyWorkflowPageProps) {
  return (
    <div>
      <div className="main-header">
        <div>
          <h2>🔄 我的工作流</h2>
          <p>自定义业务流水线，让 AI 团队自动化运转</p>
        </div>
        <div className="header-actions">
          <button className="header-btn outline" onClick={() => showToast("正在打开模板库", "info")}>
            📚 模板中心
          </button>
          <button className="header-btn primary" onClick={() => showToast("进入工作流编辑器", "success")}>
            ➕ 新建工作流
          </button>
        </div>
      </div>

      <div className="content-area" style={{ paddingTop: 0 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {workflows.map(wf => (
            <div key={wf.id} className="card" style={{ padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: 12, height: 12, borderRadius: "50%", background: wf.status === "已启用" ? "#00B894" : "#DFE6E9", boxShadow: wf.status === "已启用" ? "0 0 8px #00B89488" : "none" }}></div>
                  <h3 style={{ fontSize: "16px", fontWeight: "600", margin: 0 }}>{wf.name}</h3>
                  <span style={{ fontSize: "12px", background: "#F8F9FA", padding: "4px 8px", borderRadius: "6px", color: "#636E72" }}>{wf.trigger}</span>
                </div>
                <div style={{ display: "flex", gap: "12px" }}>
                  <button style={{ background: "transparent", border: "none", color: "#A0AEC0", cursor: "pointer", fontSize: "14px" }} onClick={() => showToast("查看运行日志", "info")}>日志</button>
                  <button style={{ background: "transparent", border: "none", color: "#6C5CE7", cursor: "pointer", fontSize: "14px", fontWeight: "500" }} onClick={() => showToast("打开工作流画布", "success")}>编辑</button>
                </div>
              </div>

              {/* 节点流程图 */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", overflowX: "auto", paddingBottom: "8px" }}>
                {wf.nodes.map((node, index) => (
                  <div key={index} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ 
                      padding: "8px 16px", 
                      background: index === 0 || index === wf.nodes.length - 1 ? `${wf.color}15` : "#F8F9FA", 
                      color: index === 0 || index === wf.nodes.length - 1 ? wf.color : "#2D3436",
                      border: index === 0 || index === wf.nodes.length - 1 ? `1px solid ${wf.color}40` : "1px solid #E2E8F0",
                      borderRadius: "8px",
                      fontSize: "13px",
                      fontWeight: index === 0 || index === wf.nodes.length - 1 ? "600" : "500",
                      whiteSpace: "nowrap"
                    }}>
                      {node}
                    </div>
                    {index < wf.nodes.length - 1 && (
                      <div style={{ color: "#CBD5E0", fontSize: "12px" }}>➔</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}