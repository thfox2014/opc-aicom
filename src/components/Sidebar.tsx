"use client";

import { useState } from "react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: "home", icon: "🏠", label: "首页", section: "核心板块" },
  { id: "community", icon: "🌐", label: "社区", badge: "508", section: "核心板块" },
  { id: "tasks", icon: "📋", label: "任务中心", badge: "23", badgeType: "hot", section: "核心板块" },
  { id: "ai-expert", icon: "🤖", label: "AI资源", badge: "12", badgeType: "hot", section: "核心板块" },
  { id: "business", icon: "🎨", label: "服务中心", badge: "16", section: "核心板块" },
  { id: "ai-manager", icon: "💬", label: "AI管家", badge: "智能", badgeType: "hot", section: "核心板块" },
  { id: "contract", icon: "📝", label: "智能协议", section: "基础设施" },
  { id: "content-studio", icon: "🏢", label: "我的OPC", section: "基础设施" },
  { id: "my-agent", icon: "🤖", label: "我的智能体", section: "基础设施" },
  { id: "my-workflow", icon: "🔄", label: "我的工作流", section: "基础设施" },
  { id: "opc-workbench", icon: "💻", label: "OPC工作台", section: "基础设施" },
  { id: "points-mall", icon: "🎁", label: "积分商城", badge: "新", badgeType: "hot", section: "生态" },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const sections = navItems.reduce((acc, item) => {
    if (!acc[item.section]) acc[item.section] = [];
    acc[item.section].push(item);
    return acc;
  }, {} as Record<string, typeof navItems>);

  return (
    <aside className="sidebar" style={{ width: isCollapsed ? 80 : 260, minWidth: isCollapsed ? 80 : 260, transition: "all 0.3s ease", position: "relative" }}>
      <div className="sidebar-logo" style={{ padding: isCollapsed ? "24px 10px" : "24px 20px", textAlign: isCollapsed ? "center" : "left" }}>
        <h1 style={{ fontSize: isCollapsed ? 16 : 20 }}>{isCollapsed ? "AICom" : "OPC·AICom"}</h1>
        {!isCollapsed && <p>面向OPC的AI赋能协作平台</p>}
      </div>

      <div className="sidebar-nav" style={{ padding: isCollapsed ? "16px 8px" : "16px 12px" }}>
        {Object.entries(sections).map(([section, items]) => (
          <div key={section} className="nav-section">
            {!isCollapsed && <div className="nav-section-title">{section}</div>}
            {isCollapsed && <div style={{ height: 16 }}></div>}
            {items.map((item) => (
              <div
                key={item.id}
                className={`nav-item ${activeTab === item.id ? "active" : ""}`}
                onClick={() => onTabChange(item.id)}
                title={isCollapsed ? item.label : undefined}
                style={{ padding: isCollapsed ? "12px" : "12px 16px", justifyContent: isCollapsed ? "center" : "flex-start" }}
              >
                <span className="nav-icon" style={{ marginRight: isCollapsed ? 0 : 12 }}>{item.icon}</span>
                {!isCollapsed && <span>{item.label}</span>}
                {!isCollapsed && item.badge && (
                  <span className={`nav-badge ${item.badgeType === "hot" ? "hot" : ""}`}>
                    {item.badge}
                  </span>
                )}
                {isCollapsed && item.badge && item.badgeType === "hot" && (
                  <div style={{ position: "absolute", top: 4, right: 4, width: 6, height: 6, borderRadius: "50%", background: "#FD79A8" }}></div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Toggle Button */}
      <div 
        onClick={() => setIsCollapsed(!isCollapsed)}
        style={{
          position: "absolute",
          right: 0,
          top: "50%",
          transform: "translate(50%, -50%)",
          width: 16,
          height: 48,
          background: "#2A2B3C",
          border: "1px solid #3E4059",
          borderRight: "none",
          borderRadius: "8px 0 0 8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 10,
          color: "rgba(255,255,255,0.6)",
          fontSize: 10,
          boxShadow: "-2px 0 4px rgba(0,0,0,0.1)",
          transition: "all 0.2s"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "rgba(255,255,255,0.9)";
          e.currentTarget.style.background = "#3E4059";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "rgba(255,255,255,0.6)";
          e.currentTarget.style.background = "#2A2B3C";
        }}
      >
        <i className={`fas fa-chevron-${isCollapsed ? "right" : "left"}`} style={{ marginLeft: isCollapsed ? 0 : -4 }}></i>
      </div>

      {/* 用户信息与收起菜单按钮区域 */}
      <div style={{ padding: isCollapsed ? "16px 12px" : "12px 16px 16px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: 16 }}>
        {/* 用户信息 */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: isCollapsed ? "center" : "flex-start" }}>
          <div
            title={isCollapsed ? "SuperBuilder" : undefined}
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #6C5CE7, #A29BFE)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              fontWeight: 600,
              color: "white",
              flexShrink: 0
            }}
          >
            S
          </div>
          {!isCollapsed && (
            <div style={{ overflow: "hidden" }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "white", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>SuperBuilder</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>AI 原生创业者</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
