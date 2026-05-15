"use client";
import { useState, useEffect } from "react";

interface HomePageProps {
  showToast: (message: string, type?: string) => void;
}

interface StatItem {
  icon: string;
  bg: string;
  value: string;
  label: string;
  change: string;
  trend: string;
}

interface QuickAction {
  icon: string;
  label: string;
  desc: string;
}

export default function HomePage({ showToast }: HomePageProps) {
  const [stats, setStats] = useState<StatItem[]>([]);
  const [quickActions, setQuickActions] = useState<QuickAction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("HomePage useEffect triggered. Fetching data...");
    let isMounted = true;
    
    const fetchData = async () => {
      try {
        console.log("Attempting to fetch from localhost:5001...");
        const [statsRes, actionsRes] = await Promise.all([
          fetch('http://localhost:5001/api/home/stats', { cache: 'no-store' }),
          fetch('http://localhost:5001/api/home/quick-actions', { cache: 'no-store' })
        ]);
        
        console.log("Fetch responses received", statsRes.ok, actionsRes.ok);
        
        if (statsRes.ok && isMounted) {
          const statsData = await statsRes.json();
          console.log("Stats data:", statsData);
          setStats(statsData);
        }
        if (actionsRes.ok && isMounted) {
          const actionsData = await actionsRes.json();
          console.log("Actions data:", actionsData);
          setQuickActions(actionsData);
        }
      } catch (error) {
        console.error("Error fetching home data:", error);
        if (isMounted) {
          showToast("获取数据失败，请检查后端服务", "error");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();
    
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <div style={{ padding: 40, textAlign: 'center' }}>加载中...</div>;
  }

  return (
    <div>
      <div className="main-header">
        <div>
          <h2>🏠 首页</h2>
          <p>欢迎来到 OPC 赋能中心，先看整体社区与业务活跃度</p>
        </div>
        <div className="header-actions">
          <button className="header-btn outline" onClick={() => showToast("已打开数据明细", "info")}>
            📈 查看趋势
          </button>
          <button className="header-btn primary" onClick={() => showToast("正在进入工作台", "success")}>
            ⚡ 进入工作台
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(108,92,231,0.1)" }}>📋</div>
          <div className="stat-value">156</div>
          <div className="stat-label">进行中任务</div>
          <div className="stat-change up">↑ 较上周 +23</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(0,206,201,0.1)" }}>✅</div>
          <div className="stat-value">892</div>
          <div className="stat-label">已完成任务</div>
          <div className="stat-change up">↑ 完成率 94%</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(253,121,168,0.1)" }}>💰</div>
          <div className="stat-value">¥286K</div>
          <div className="stat-label">累计交易额</div>
          <div className="stat-change up">↑ 较上月 +32%</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "rgba(0,184,148,0.1)" }}>👥</div>
          <div className="stat-value">48</div>
          <div className="stat-label">活跃服务商</div>
          <div className="stat-change up">↑ 本月新增 12 人</div>
        </div>
      </div>

      <div className="stats-grid" style={{ marginTop: 24 }}>
        {stats.map((stat, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ background: stat.bg }}>{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <div className={`stat-change ${stat.trend}`}>{stat.change}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="content-area" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: "#FDCB6E" }}>⚡</span> 快速操作
          </h3>
          <span className="section-link" style={{ color: "var(--primary)" }}>全部服务 →</span>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: 12,
            marginBottom: 32,
          }}
        >
          {quickActions.map((action, i) => (
            <div
              key={i}
              onClick={() => showToast(`正在跳转至 ${action.label} 服务`, "info")}
              style={{
                background: "white",
                borderRadius: 12,
                border: "1px solid #EDEDED",
                padding: "24px 16px",
                textAlign: "center",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#A29BFE";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(108,92,231,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#EDEDED";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 12 }}>{action.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{action.label}</div>
              <div style={{ fontSize: 12, color: "#636E72" }}>{action.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
