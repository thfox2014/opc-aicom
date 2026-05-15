"use client";

import { useState, useEffect } from "react";

interface AIExpertPageProps {
  showToast: (message: string, type?: string) => void;
}

interface ResourceItem {
  id: number;
  name: string;
  owner: string;
  category: string;
  price: string;
  usage: string;
  rating: number;
  desc: string;
  icon: string;
  bg: string;
}

interface TransactionItem {
  id: number;
  title: string;
  owner: string;
  price: string;
  usage: string;
  icon: string;
  bg: string;
  time: string;
}

const experts = [
  {
    id: 1,
    name: "AI工作流设计师",
    avatar: "🚀",
    bg: "linear-gradient(135deg, #6C5CE7, #A29BFE)",
    title: "ComfyUI / Dify 工作流专家",
    specs: ["ComfyUI", "Dify", "AI Agent", "RAG"],
    rating: 4.9,
    consultations: 328,
    price: "200 积分/次",
    desc: "精通AI工作流搭建，帮你从0到1设计自动化生产管线，支持ComfyUI节点编排、Dify应用构建、RAG知识库搭建。",
  },
  {
    id: 2,
    name: "大模型应用架构师",
    avatar: "🧠",
    bg: "linear-gradient(135deg, #00CEC9, #81ECEC)",
    title: "LLM / RAG 架构专家",
    specs: ["GPT-4o", "Claude", "LangChain", "向量数据库"],
    rating: 4.8,
    consultations: 256,
    price: "350 积分/次",
    desc: "专注于大模型应用落地，擅长RAG架构设计、Prompt Engineering、Agent开发，助力你的AI产品快速上线。",
  },
  {
    id: 3,
    name: "自动化流程专家",
    avatar: "⚡",
    bg: "linear-gradient(135deg, #FD79A8, #FDCB6E)",
    title: "n8n / Zapier 自动化专家",
    specs: ["n8n", "Zapier", "Make", "Python自动化"],
    rating: 4.7,
    consultations: 189,
    price: "150 积分/次",
    desc: "帮你搭建企业级自动化工作流，从数据采集、处理到分发全链路自动化，节省80%重复工作时间。",
  },
  {
    id: 4,
    name: "AI内容创作师",
    avatar: "🎨",
    bg: "linear-gradient(135deg, #0984E3, #74B9FF)",
    title: "AIGC / 多模态创作专家",
    specs: ["Midjourney", "SD", "Runway", "Pika"],
    rating: 4.9,
    consultations: 412,
    price: "180 积分/次",
    desc: "多模态AI内容创作专家，覆盖文生图、图生视频、AI绘画工作流，帮助创作者提升内容生产效率与质量。",
  },
  {
    id: 5,
    name: "数据智能分析师",
    avatar: "📊",
    bg: "linear-gradient(135deg, #00B894, #55EFC4)",
    title: "数据分析 / BI 专家",
    specs: ["Python", "SQL", "BI工具", "数据可视化"],
    rating: 4.6,
    consultations: 145,
    price: "250 积分/次",
    desc: "数据分析全流程专家，从数据清洗、建模到可视化看板搭建，用数据驱动业务决策。",
  },
  {
    id: 6,
    name: "AI产品策略顾问",
    avatar: "💡",
    bg: "linear-gradient(135deg, #E17055, #FAB1A0)",
    title: "AI产品 / 商业化专家",
    specs: ["产品策略", "商业模式", "用户增长", "融资"],
    rating: 4.8,
    consultations: 201,
    price: "500 积分/次",
    desc: "帮助AI创业者从产品定位、MVP验证到商业化落地，提供实战经验丰富的产品策略咨询。",
  },
];

const recommendations = [
  { title: "AI客服SaaS MVP搭建咨询", expert: "AI产品策略顾问", status: "进行中", time: "2天前" },
  { title: "ComfyUI电商工作流优化", expert: "AI工作流设计师", status: "已完成", time: "5天前" },
  { title: "RAG知识库架构设计", expert: "大模型应用架构师", status: "已完成", time: "1周前" },
];

const mockIPResources = [
  {
    id: 1,
    name: "皮卡丘 官方IP授权包",
    owner: "任天堂/Pokémon",
    category: "二次元动漫IP",
    price: "8,999 积分",
    usage: "2,843 次授权",
    rating: 4.9,
    desc: "正版皮卡丘数字资产授权，包含3D模型、2D原画、官方配音包，可用于电商商品素材、数字人、游戏NPC等AI生成场景。",
    icon: "⚡",
    bg: "linear-gradient(135deg, #FDCB6E, #FFEAA7)",
  },
  {
    id: 2,
    name: "火影忍者 官方IP授权包",
    owner: "集英社/Studio Pierrot",
    category: "二次元动漫IP",
    price: "12,999 积分",
    usage: "5,120 次授权",
    rating: 4.9,
    desc: "火影忍者核心角色（鸣人、佐助、卡卡西等）模型与音色库。支持通过Lora微调生成指定画风的漫画、短视频或数字人分身。",
    icon: "🌀",
    bg: "linear-gradient(135deg, #E17055, #FAB1A0)",
  },
  {
    id: 3,
    name: "初音未来 官方IP授权包",
    owner: "Crypton Future Media",
    category: "虚拟偶像IP",
    price: "6,999 积分",
    usage: "1,932 次授权",
    rating: 4.8,
    desc: "包含初音未来V4X核心音源库、全套MMD动作数据、官方正版插画素材。支持通过AI音乐生成工具快速编曲填词并合成MV。",
    icon: "🎤",
    bg: "linear-gradient(135deg, #00CEC9, #81ECEC)",
  },
];

export default function AIExpertPage({ showToast }: AIExpertPageProps) {
  const [showConsultModal, setShowConsultModal] = useState<number | null>(null);
  const [activeResourceTab, setActiveResourceTab] = useState<"ip" | "expert">("ip");

  const [ipResources, setIpResources] = useState<ResourceItem[]>([]);
  const [genericResources, setGenericResources] = useState<ResourceItem[]>([]);
  const [recentTransactions, setRecentTransactions] = useState<TransactionItem[]>([]);

  useEffect(() => {
    // Fetch IP resources
    fetch("http://localhost:5001/api/resource/ips", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setIpResources(data))
      .catch((err) => console.error(err));

    // Fetch Generic resources
    fetch("http://localhost:5001/api/resource/generics", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setGenericResources(data))
      .catch((err) => console.error(err));

    // Fetch Transactions
    fetch("http://localhost:5001/api/resource/transactions", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setRecentTransactions(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <div className="main-header">
        <div>
          <h2>🧠 AI资源</h2>
          <p>聚合可交易IP资源与专家服务，帮助OPC快速补齐能力</p>
        </div>
        <div className="header-actions">
          <div className="search-bar">
            <span>🔍</span>
            <input type="text" placeholder={activeResourceTab === "ip" ? "搜索IP资源或场景..." : "搜索专家或技能..."} />
          </div>
        </div>
      </div>

      <div className="stats-grid">
        {activeResourceTab === "ip" ? (
          <>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(108,92,231,0.1)" }}>📦</div>
              <div className="stat-value">126</div>
              <div className="stat-label">在架IP资源</div>
              <div className="stat-change up">↑ 本月新增 14 个</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(0,206,201,0.1)" }}>🔁</div>
              <div className="stat-value">9,540</div>
              <div className="stat-label">累计调用</div>
              <div className="stat-change up">↑ 周增长 21%</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(253,121,168,0.1)" }}>💎</div>
              <div className="stat-value">4.8</div>
              <div className="stat-label">资源评分均值</div>
              <div className="stat-change up">↑ 优质率 91%</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(0,184,148,0.1)" }}>💰</div>
              <div className="stat-value">32.8k</div>
              <div className="stat-label">本月交易积分</div>
              <div className="stat-change up">↑ 资源流转活跃</div>
            </div>
          </>
        ) : (
          <>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(108,92,231,0.1)" }}>🧑‍🔬</div>
              <div className="stat-value">48</div>
              <div className="stat-label">认证专家</div>
              <div className="stat-change up">↑ 本月新增 6 位</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(0,206,201,0.1)" }}>💬</div>
              <div className="stat-value">1,892</div>
              <div className="stat-label">累计咨询</div>
              <div className="stat-change up">↑ 好评率 98.5%</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(253,121,168,0.1)" }}>🏆</div>
              <div className="stat-value">27</div>
              <div className="stat-label">专家徽章技能</div>
              <div className="stat-change up">↑ 覆盖 12 个领域</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(0,184,148,0.1)" }}>🎯</div>
              <div className="stat-value">93%</div>
              <div className="stat-label">问题解决率</div>
              <div className="stat-change up">↑ 平均响应 &lt;10min</div>
            </div>
          </>
        )}
      </div>

      <div className="content-area" style={{ paddingTop: 0 }}>
        <div className="sub-tabs" style={{ marginBottom: 20 }}>
          <button
            className={`sub-tab ${activeResourceTab === "ip" ? "active" : ""}`}
            onClick={() => setActiveResourceTab("ip")}
          >
            🧩 IP资源
          </button>
          <button
            className={`sub-tab ${activeResourceTab === "expert" ? "active" : ""}`}
            onClick={() => setActiveResourceTab("expert")}
          >
            🤖 AI专家
          </button>
        </div>

        {activeResourceTab === "ip" ? (
          <>
            <div className="grid-3">
              {/* Render IP Resources */}
              {ipResources.map((item) => (
                <div key={`ip-${item.id}`} className="expert-card">
                  <div className="expert-avatar" style={{ background: item.bg }}>
                    {item.icon}
                  </div>
                  <div className="expert-name">{item.name}</div>
                  <div className="expert-title">{item.category}</div>
                  <div className="post-excerpt" style={{ fontSize: 13, marginTop: 8, marginBottom: 12 }}>
                    {item.desc}
                  </div>
                  <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                    <span className="expert-spec">发布者：{item.owner}</span>
                    <span className="expert-spec">评分：⭐ {item.rating}</span>
                    <span className="expert-spec">{item.usage}</span>
                  </div>
                  <div className="expert-footer">
                    <div className="expert-price">{item.price}</div>
                    <button
                      className="task-btn"
                      style={{ fontSize: 12, padding: "6px 12px" }}
                      onClick={() => showToast(`已添加IP资源：${item.name}`, "success")}
                    >
                      立即接入
                    </button>
                  </div>
                </div>
              ))}
              
              {/* Render Generic Resources */}
              {genericResources.map((item) => (
                <div key={`generic-${item.id}`} className="expert-card">
                  <div className="expert-avatar" style={{ background: item.bg }}>
                    {item.icon}
                  </div>
                  <div className="expert-name">{item.name}</div>
                  <div className="expert-title">{item.category}</div>
                  <div className="post-excerpt" style={{ fontSize: 13, marginTop: 8, marginBottom: 12 }}>
                    {item.desc}
                  </div>
                  <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                    <span className="expert-spec">发布者：{item.owner}</span>
                    <span className="expert-spec">评分：⭐ {item.rating}</span>
                    <span className="expert-spec">{item.usage}</span>
                  </div>
                  <div className="expert-footer">
                    <div className="expert-price">{item.price}</div>
                    <button
                      className="task-btn"
                      style={{ fontSize: 12, padding: "6px 12px", background: "#00CEC9" }}
                      onClick={() => showToast(`已添加通用资源：${item.name}`, "success")}
                    >
                      立即接入
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="card" style={{ marginTop: 32 }}>
              <div className="card-header">
                <h3>📜 最近交易记录</h3>
                <span className="section-link">查看全部 →</span>
              </div>
              <div className="card-body" style={{ padding: "12px 20px" }}>
                {recentTransactions.map((item, i) => (
                  <div key={item.id} className="activity-item" style={{ borderBottom: i < recentTransactions.length - 1 ? "1px solid #F0F0F0" : "none" }}>
                    <div className="activity-icon" style={{ background: item.bg || "rgba(108,92,231,0.1)" }}>{item.icon || "🧾"}</div>
                    <div className="activity-content">
                      <div className="activity-text">
                        <strong>{item.title}</strong>
                        <span style={{ color: "#636E72", marginLeft: 8 }}>— {item.owner}</span>
                      </div>
                      <div className="activity-time">{item.price} · {item.time}</div>
                    </div>
                    <button
                      className="task-btn outline"
                      style={{ fontSize: 12, padding: "4px 12px", flexShrink: 0 }}
                      onClick={() => showToast("资源详情功能即将上线", "info")}
                    >
                      查看详情
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="sub-tabs">
              <button className="sub-tab active">🏆 推荐专家</button>
              <button className="sub-tab">🔥 热门咨询</button>
              <button className="sub-tab">🆕 最新入驻</button>
              <button className="sub-tab">📁 我的咨询 ({recommendations.length})</button>
              <button
                className="sub-tab"
                style={{ marginLeft: "auto" }}
                onClick={() => showToast("AI助手功能即将上线！", "info")}
              >
                🤖 AI智能匹配
              </button>
            </div>

            {/* Expert Grid */}
            <div className="grid-3">
              {experts.map((expert) => (
                <div
                  key={expert.id}
                  className="expert-card"
                  onClick={() => setShowConsultModal(expert.id)}
                >
                  <div
                    className="expert-avatar"
                    style={{ background: expert.bg }}
                  >
                    {expert.avatar}
                  </div>
                  <div className="expert-name">{expert.name}</div>
                  <div className="expert-title">{expert.title}</div>
                  <div className="expert-specs">
                    {expert.specs.map((spec) => (
                      <span key={spec} className="expert-spec">{spec}</span>
                    ))}
                  </div>
                  <div className="post-excerpt" style={{ fontSize: 13, marginTop: 8, marginBottom: 12 }}>
                    {expert.desc}
                  </div>
                  <div className="expert-footer">
                    <div className="expert-rating">
                      ⭐ {expert.rating}
                      <span style={{ color: "#B0B0B0", marginLeft: 4 }}>
                        ({expert.consultations} 咨询)
                      </span>
                    </div>
                    <div className="expert-price">{expert.price}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* My Consultations */}
            <div className="card" style={{ marginTop: 32 }}>
              <div className="card-header">
                <h3>📁 我的咨询记录</h3>
                <span className="section-link">查看全部 →</span>
              </div>
              <div className="card-body" style={{ padding: "12px 20px" }}>
                {recommendations.map((rec, i) => (
                  <div key={i} className="activity-item">
                    <div
                      className="activity-icon"
                      style={{
                        background: rec.status === "进行中" ? "rgba(108,92,231,0.1)" : "rgba(0,184,148,0.1)",
                      }}
                    >
                      {rec.status === "进行中" ? "⏳" : "✅"}
                    </div>
                    <div className="activity-content">
                      <div className="activity-text">
                        <strong>{rec.title}</strong>
                        <span style={{ color: "#636E72", marginLeft: 8 }}>— {rec.expert}</span>
                      </div>
                      <div className="activity-time">
                        {rec.status} · {rec.time}
                      </div>
                    </div>
                    <button
                      className="task-btn outline"
                      style={{ fontSize: 12, padding: "4px 12px", flexShrink: 0 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        showToast("查看咨询详情", "info");
                      }}
                    >
                      {rec.status === "进行中" ? "继续咨询" : "查看回顾"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Consult Modal */}
      {showConsultModal !== null && (
        <div className="modal-overlay" onClick={() => setShowConsultModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>💬 预约咨询</h3>
              <button className="modal-close" onClick={() => setShowConsultModal(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: experts.find((e) => e.id === showConsultModal)?.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                  }}
                >
                  {experts.find((e) => e.id === showConsultModal)?.avatar}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 16 }}>
                    {experts.find((e) => e.id === showConsultModal)?.name}
                  </div>
                  <div style={{ fontSize: 13, color: "#636E72" }}>
                    {experts.find((e) => e.id === showConsultModal)?.title}
                  </div>
                </div>
                <div style={{ marginLeft: "auto", textAlign: "right" }}>
                  <div style={{ fontWeight: 700, fontSize: 16, color: "#6C5CE7" }}>
                    {experts.find((e) => e.id === showConsultModal)?.price}
                  </div>
                  <div style={{ fontSize: 11, color: "#B0B0B0" }}>约30-60分钟</div>
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#555" }}>
                  咨询主题
                </label>
                <input
                  type="text"
                  placeholder="例如：AI客服系统架构咨询"
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: "1px solid #E0E0E0",
                    borderRadius: 8,
                    fontSize: 14,
                    outline: "none",
                  }}
                />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#555" }}>
                  问题描述
                </label>
                <textarea
                  placeholder="详细描述你的问题或需求，帮助专家提前了解情况..."
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: "1px solid #E0E0E0",
                    borderRadius: 8,
                    fontSize: 14,
                    outline: "none",
                    resize: "vertical",
                    fontFamily: "inherit",
                  }}
                />
              </div>
              <div
                style={{
                  background: "rgba(253,203,110,0.1)",
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 16,
                  fontSize: 13,
                  color: "#636E72",
                }}
              >
                💡 咨询费用将从你的社区积分中扣除。如专家未在24小时内响应，积分将全额退还。
              </div>
              <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                <button
                  style={{
                    padding: "8px 20px",
                    borderRadius: 8,
                    border: "1px solid #E0E0E0",
                    background: "white",
                    cursor: "pointer",
                    fontSize: 14,
                  }}
                  onClick={() => setShowConsultModal(null)}
                >
                  取消
                </button>
                <button
                  style={{
                    padding: "8px 20px",
                    borderRadius: 8,
                    border: "none",
                    background: "#6C5CE7",
                    color: "white",
                    cursor: "pointer",
                    fontSize: 14,
                  }}
                  onClick={() => {
                    setShowConsultModal(null);
                    showToast("咨询预约成功！专家将尽快与你联系", "success");
                  }}
                >
                  确认预约（扣除积分）
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
