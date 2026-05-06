"use client";

import { useState } from "react";

interface EventsPageProps {
  showToast: (message: string, type?: string) => void;
  embedded?: boolean;
}

const eventsList = [
  {
    id: 1,
    title: "2026 AI Native 创新者大会",
    type: "线下峰会",
    status: "报名中",
    date: "2026.05.15 - 05.16",
    location: "上海 · 国际会议中心",
    participants: 1250,
    maxParticipants: 2000,
    banner: "linear-gradient(135deg, #6C5CE7, #A29BFE)",
    tags: ["行业峰会", "资源对接", "项目路演"],
  },
  {
    id: 2,
    title: "第4期 AIGC 商业化落地实战营",
    type: "线上直播",
    status: "即将开始",
    date: "2026.05.05 20:00",
    location: "腾讯会议",
    participants: 342,
    maxParticipants: 500,
    banner: "linear-gradient(135deg, #00CEC9, #81ECEC)",
    tags: ["实战教学", "变现指南", "案例解析"],
  },
  {
    id: 3,
    title: "OPC 平台创作者沙龙（北京站）",
    type: "线下沙龙",
    status: "报名中",
    date: "2026.05.20 14:00",
    location: "北京 · 中关村创业大街",
    participants: 89,
    maxParticipants: 100,
    banner: "linear-gradient(135deg, #FD79A8, #FDCB6E)",
    tags: ["同城面基", "闭门交流", "下午茶"],
  },
  {
    id: 4,
    title: "AI 辅助编程：从入门到精通",
    type: "系列课程",
    status: "已结束",
    date: "2026.04.10 - 04.25",
    location: "线上录播",
    participants: 5600,
    maxParticipants: null,
    banner: "linear-gradient(135deg, #0984E3, #74B9FF)",
    tags: ["技能提升", "代码效率", "工具使用"],
  },
  {
    id: 5,
    title: "2026 独立开发者 Demo Day",
    type: "线上路演",
    status: "作品征集中",
    date: "2026.06.01",
    location: "Bilibili 直播间",
    participants: 45,
    maxParticipants: 200,
    banner: "linear-gradient(135deg, #00B894, #55EFC4)",
    tags: ["产品路演", "投资人点评", "奖金池"],
  },
  {
    id: 6,
    title: "新出海：AI+跨境电商闭门会",
    type: "线下闭门会",
    status: "审核中",
    date: "2026.05.28 14:00",
    location: "深圳 · 南山区",
    participants: 32,
    maxParticipants: 50,
    banner: "linear-gradient(135deg, #E17055, #FAB1A0)",
    tags: ["跨境出海", "闭门私董会", "高端人脉"],
  },
];

const categories = ["全部活动", "线下峰会", "线上直播", "沙龙聚会", "路演比赛"];

export default function EventsPage({ showToast, embedded = false }: EventsPageProps) {
  const [activeCategory, setActiveCategory] = useState("全部活动");

  const filteredEvents = activeCategory === "全部活动" 
    ? eventsList 
    : eventsList.filter(e => e.type.includes(activeCategory.replace("聚会", "").replace("比赛", "")));

  const getStatusColor = (status: string) => {
    switch (status) {
      case "报名中": return { bg: "rgba(108,92,231,0.1)", text: "#6C5CE7" };
      case "即将开始": return { bg: "rgba(0,184,148,0.1)", text: "#00B894" };
      case "作品征集中": return { bg: "rgba(253,203,110,0.1)", text: "#E17055" };
      case "审核中": return { bg: "rgba(0,206,201,0.1)", text: "#00CEC9" };
      default: return { bg: "rgba(99,110,114,0.1)", text: "#636E72" };
    }
  };

  return (
    <div>
      {!embedded && (
        <div className="main-header">
          <div>
            <h2>🎟️ 活动中心</h2>
            <p>参与线上线下精彩活动，结识更多同频伙伴</p>
          </div>
          <div className="header-actions">
            <div className="search-bar">
              <span>🔍</span>
              <input type="text" placeholder="搜索活动名称或城市..." />
            </div>
            <button className="header-btn outline" onClick={() => showToast("活动日历已导出", "success")}>
              📅 导出日历
            </button>
          </div>
        </div>
      )}

      {/* 轮播图/推荐位 (静态展示) */}
      <div style={{ marginBottom: 32, overflow: "hidden", position: "relative", height: 280, background: "linear-gradient(135deg, #1e1e2e 0%, #2d3436 100%)", display: "flex", alignItems: "center" }}>
        <div style={{ padding: 48, zIndex: 1, position: "relative", color: "white", width: "60%" }}>
          <div style={{ display: "inline-block", padding: "4px 12px", background: "rgba(255,255,255,0.2)", borderRadius: 20, fontSize: 12, marginBottom: 16, backdropFilter: "blur(10px)" }}>年度重磅</div>
          <h2 style={{ fontSize: 32, marginBottom: 12, lineHeight: 1.2 }}>2026 AI Native 创新者大会</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", marginBottom: 24, lineHeight: 1.5 }}>
            汇聚全球顶尖 AI 创业者、技术极客与早期投资人。洞见趋势，链接资源，共建 AI 原生时代的新商业生态。
          </p>
          <button style={{ padding: "10px 24px", borderRadius: 8, background: "#6C5CE7", color: "white", border: "none", fontWeight: 600, cursor: "pointer", fontSize: 15 }} onClick={() => showToast("已跳转至购票页面", "info")}>
            立即抢票
          </button>
        </div>
        {/* 装饰图形 */}
        <div style={{ position: "absolute", right: "-10%", top: "-20%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,92,231,0.4) 0%, rgba(108,92,231,0) 70%)" }}></div>
      </div>

      {/* 分类切换 */}
      <div className="content-area" style={{ paddingTop: embedded ? 0 : 0 }}>
        <div className="sub-tabs" style={{ marginBottom: 24 }}>
          {categories.map((cat) => (
            <button 
              key={cat} 
              className={`sub-tab ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
          <button 
            className="sub-tab" 
            style={{ marginLeft: "auto" }} 
            onClick={() => showToast("正在打开我的活动门票", "info")}
          >
            🎫 我的票券
          </button>
        </div>

        {/* 活动列表 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {filteredEvents.map((event) => {
            const statusStyle = getStatusColor(event.status);
            const progress = event.maxParticipants ? (event.participants / event.maxParticipants) * 100 : 0;
            
            return (
              <div 
                key={event.id} 
                className="card" 
                style={{ overflow: "hidden", cursor: "pointer", transition: "transform 0.2s" }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
                onClick={() => showToast(`查看活动详情：${event.title}`, "info")}
              >
                {/* 封面 */}
                <div style={{ height: 140, background: event.banner, position: "relative" }}>
                  <div style={{ position: "absolute", top: 12, right: 12, padding: "4px 10px", borderRadius: 12, background: "rgba(255,255,255,0.9)", fontSize: 12, fontWeight: 600, color: statusStyle.text }}>
                    {event.status}
                  </div>
                  <div style={{ position: "absolute", bottom: 12, left: 12, display: "flex", gap: 6 }}>
                    {event.tags.map(tag => (
                      <span key={tag} style={{ padding: "2px 8px", background: "rgba(0,0,0,0.5)", color: "white", borderRadius: 4, fontSize: 11, backdropFilter: "blur(4px)" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* 内容 */}
                <div style={{ padding: 20 }}>
                  <h3 style={{ fontSize: 16, marginBottom: 12, lineHeight: 1.4, height: 44, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {event.title}
                  </h3>
                  
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", fontSize: 13, color: "#636E72" }}>
                      <span style={{ marginRight: 8 }}>🕒</span> {event.date}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", fontSize: 13, color: "#636E72" }}>
                      <span style={{ marginRight: 8 }}>📍</span> {event.location}
                    </div>
                  </div>
                  
                  {/* 进度/人数 */}
                  <div style={{ borderTop: "1px solid #F0F0F0", paddingTop: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6, color: "#636E72" }}>
                      <span>已报名 {event.participants} 人</span>
                      {event.maxParticipants && <span>限额 {event.maxParticipants} 人</span>}
                    </div>
                    {event.maxParticipants && (
                      <div style={{ width: "100%", height: 4, background: "#F0F0F0", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ width: `${progress}%`, height: "100%", background: progress > 90 ? "#E17055" : "#6C5CE7" }}></div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
