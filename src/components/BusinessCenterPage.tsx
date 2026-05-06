"use client";

import { useState } from "react";

interface BusinessCenterPageProps {
  showToast: (message: string, type?: string) => void;
}

const businessServices = [
  {
    id: 3,
    title: "我的OPC",
    subtitle: "城市级内容生产线",
    icon: "🎨",
    banner: "linear-gradient(135deg, #FD79A8, #FDCB6E)",
    desc: "AI驱动的内容批量生产平台。从文案、图片到视频，一站式内容生产，支持多平台一键分发。",
    status: "active",
    label: "已上线",
    features: ["AI写作", "AI绘图", "视频制作", "多平台分发"],
  },
  {
    id: 4,
    title: "人才孵化器",
    subtitle: "超级个体成长计划",
    icon: "🌱",
    banner: "linear-gradient(135deg, #0984E3, #74B9FF)",
    desc: "面向AI原生时代的个人成长加速器。提供技能培训、项目实战、导师1v1指导、资源对接。",
    status: "beta",
    label: "内测中",
    features: ["技能培训", "实战项目", "导师指导", "资源对接"],
  },
  {
    id: 5,
    title: "融资对接",
    subtitle: "资本加速器",
    icon: "💰",
    banner: "linear-gradient(135deg, #00B894, #55EFC4)",
    desc: "连接优质投资机构与AI创业项目。提供商业计划书优化、路演辅导、投资人对接等一站式融资服务。",
    status: "beta",
    label: "内测中",
    features: ["BP优化", "路演辅导", "投资人对接", "FA服务"],
  },
  {
    id: 6,
    title: "法律与财税",
    subtitle: "创业合规助手",
    icon: "🛡️",
    banner: "linear-gradient(135deg, #E17055, #FAB1A0)",
    desc: "为AI创业者提供公司注册、知识产权保护、合同审查、税务筹划等专业服务。",
    status: "beta",
    label: "内测中",
    features: ["公司注册", "商标专利", "合同审查", "税务筹划"],
  },
  {
    id: 7,
    title: "积分商城",
    subtitle: "社区积分兑换",
    icon: "🎁",
    banner: "linear-gradient(135deg, #FDCB6E, #FAB1A0)",
    desc: "用社区积分兑换算力时长、AI工具会员、专家咨询券、实体周边等超值好物。",
    status: "active",
    label: "已上线",
    features: ["算力券", "工具会员", "咨询券", "实体周边"],
  },
  {
    id: 8,
    title: "合作联盟",
    subtitle: "生态合作伙伴",
    icon: "🤝",
    banner: "linear-gradient(135deg, #A29BFE, #81ECEC)",
    desc: "汇聚AI生态上下游合作伙伴，提供技术合作、渠道共享、联合营销等合作机会。",
    status: "beta",
    label: "即将开放",
    features: ["技术合作", "渠道共享", "联合营销", "生态对接"],
  },
];

export default function BusinessCenterPage({ showToast }: BusinessCenterPageProps) {
  const [activeSubTab, setActiveSubTab] = useState("all");

  const filteredServices = activeSubTab === "all"
    ? businessServices
    : activeSubTab === "active"
    ? businessServices.filter((s) => s.status === "active")
    : businessServices.filter((s) => s.status === "beta");

  return (
    <div>
      <div className="main-header">
        <div>
          <h2>🏢 服务中心</h2>
          <p>一站式AI赋能服务，用积分解锁全部能力</p>
        </div>
        <div className="header-actions">
          <div className="search-bar">
            <span>🔍</span>
            <input type="text" placeholder="搜索服务..." />
          </div>
          <button className="header-btn outline" onClick={() => showToast("收藏功能已开启", "info")}>
            ⭐ 我的收藏
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(108,92,231,0.1)" }}>🏢</div>
          <div className="stat-value">8</div>
          <div className="stat-label">核心服务</div>
          <div className="stat-change up">↑ 覆盖6大领域</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(0,206,201,0.1)" }}>⚡</div>
          <div className="stat-value">1,560</div>
          <div className="stat-label">服务调用次数</div>
          <div className="stat-change up">↑ 本月 +238 次</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(253,121,168,0.1)" }}>🎯</div>
          <div className="stat-value">42</div>
          <div className="stat-label">已交付原型</div>
          <div className="stat-change up">↑ 48h交付率 89%</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(0,184,148,0.1)" }}>🤝</div>
          <div className="stat-value">28</div>
          <div className="stat-label">生态合作伙伴</div>
          <div className="stat-change up">↑ 本月新增 5 家</div>
        </div>
      </div>

      <div className="content-area" style={{ paddingTop: 0 }}>
        {/* Sub-tabs */}
        <div className="sub-tabs">
          <button
            className={`sub-tab ${activeSubTab === "all" ? "active" : ""}`}
            onClick={() => setActiveSubTab("all")}
          >
            📋 全部服务
          </button>
          <button
            className={`sub-tab ${activeSubTab === "active" ? "active" : ""}`}
            onClick={() => setActiveSubTab("active")}
          >
            ✅ 已上线
          </button>
          <button
            className={`sub-tab ${activeSubTab === "beta" ? "active" : ""}`}
            onClick={() => setActiveSubTab("beta")}
          >
            🧪 内测中
          </button>
        </div>

        {/* Service Grid */}
        <div className="grid-4">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="business-card"
              onClick={() => showToast(`正在进入 ${service.title}`, "info")}
            >
              <div
                className="business-card-banner"
                style={{ background: service.banner }}
              >
                {service.icon}
              </div>
              <div className="business-card-body">
                <div className="business-card-title">{service.title}</div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#B0B0B0",
                    marginBottom: 4,
                  }}
                >
                  {service.subtitle}
                </div>
                <div className="business-card-desc">{service.desc}</div>
                <div
                  style={{
                    display: "flex",
                    gap: 6,
                    flexWrap: "wrap",
                    marginBottom: 12,
                  }}
                >
                  {service.features.slice(0, 3).map((f) => (
                    <span
                      key={f}
                      style={{
                        fontSize: 11,
                        padding: "2px 8px",
                        borderRadius: 4,
                        background: "rgba(108,92,231,0.06)",
                        color: "#6C5CE7",
                      }}
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <div className="business-card-footer">
                  <span
                    className={`business-card-status ${service.status}`}
                  >
                    {service.label}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      color: "#6C5CE7",
                      fontWeight: 500,
                      cursor: "pointer",
                    }}
                  >
                    立即使用 →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
