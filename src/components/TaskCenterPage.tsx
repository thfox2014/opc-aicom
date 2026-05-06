"use client";

import { useState, useEffect } from "react";

interface TaskCenterPageProps {
  showToast: (message: string, type?: string) => void;
}

interface TaskItem {
  id: number;
  title: string;
  desc: string;
  budget: string;
  type: string;
  level: string;
  urgent: boolean;
  applicants: number;
  deadline: string;
}

const filterTypes = ["全部", "设计", "开发", "内容创作", "运营", "咨询"];
const filterLevels = ["全部", "初级", "中级", "高级"];

export default function TaskCenterPage({ showToast }: TaskCenterPageProps) {
  const [typeFilter, setTypeFilter] = useState("全部");
  const [levelFilter, setLevelFilter] = useState("全部");
  const [showApplyModal, setShowApplyModal] = useState<number | null>(null);
  const [showDetailModal, setShowDetailModal] = useState<TaskItem | null>(null);

  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    fetch("http://localhost:5001/api/task/all", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          setTasks(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch tasks:", err);
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredTasks = tasks.filter((t) => {
    if (typeFilter !== "全部" && t.type !== typeFilter) return false;
    if (levelFilter !== "全部" && t.level !== levelFilter) return false;
    return true;
  });

  if (loading) {
    return <div style={{ padding: 40, textAlign: "center", color: "#636E72" }}>加载任务大厅数据中...</div>;
  }

  return (
    <div>
      <div className="main-header">
        <div>
          <h2>📋 任务中心</h2>
          <p>发现优质任务，用技能赚取收益和积分</p>
        </div>
        <div className="header-actions">
          <div className="search-bar">
            <span>🔍</span>
            <input type="text" placeholder="搜索任务..." />
          </div>
          <button className="header-btn primary" onClick={() => showToast("发布任务功能即将开放！", "info")}>
            📌 发布任务
          </button>
        </div>
      </div>

      {/* Stats */}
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

      {/* Filters */}
      <div className="content-area" style={{ paddingTop: 0 }}>
        <div className="filter-bar">
          <span style={{ fontSize: 13, color: "#636E72", fontWeight: 500 }}>任务类型：</span>
          {filterTypes.map((type) => (
            <button
              key={type}
              className={`filter-chip ${typeFilter === type ? "active" : ""}`}
              onClick={() => setTypeFilter(type)}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="filter-bar" style={{ marginTop: -8 }}>
          <span style={{ fontSize: 13, color: "#636E72", fontWeight: 500 }}>难度级别：</span>
          {filterLevels.map((level) => (
            <button
              key={level}
              className={`filter-chip ${levelFilter === level ? "active" : ""}`}
              onClick={() => setLevelFilter(level)}
            >
              {level}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div style={{ marginTop: 20 }}>
          {filteredTasks.map((task) => (
            <div key={task.id} className="task-card">
              <div className="task-header">
                <div>
                  <div className="task-title">{task.title}</div>
                  <div className="post-excerpt" style={{ marginTop: 6, marginBottom: 0 }}>
                    {task.desc}
                  </div>
                </div>
                <div className="task-budget">¥{task.budget}</div>
              </div>
              <div className="task-tags">
                <span className="task-tag type">{task.type}</span>
                <span className="task-tag level">{task.level}</span>
                {task.urgent && <span className="task-tag urgent">🔥 急招</span>}
                <span className="task-tag" style={{ background: "#F0F0F0", color: "#636E72" }}>
                  🕐 {task.deadline}
                </span>
              </div>
              <div className="task-footer">
                <div className="task-applicants">
                  <div className="task-applicant-avatars">
                    {[1, 2, 3].map((i) => (
                      <span
                        key={i}
                        style={{
                          background: `linear-gradient(135deg, hsl(${i * 80}, 70%, 60%), hsl(${i * 80 + 40}, 70%, 70%))`,
                        }}
                      >
                        {String.fromCharCode(64 + i)}
                      </span>
                    ))}
                    {task.applicants > 3 && (
                      <span style={{ background: "#E0E0E0", color: "#636E72", fontSize: 9 }}>
                        +{task.applicants - 3}
                      </span>
                    )}
                  </div>
                  <span className="task-applicants-text">{task.applicants} 人已报名</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    className="task-btn outline"
                    onClick={() => setShowDetailModal(task)}
                  >
                    详情
                  </button>
                  <button
                    className="task-btn primary"
                    onClick={() => setShowApplyModal(task.id)}
                  >
                    立即报名
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {showDetailModal !== null && (
        <div className="modal-overlay" onClick={() => setShowDetailModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>📄 任务详情</h3>
              <button className="modal-close" onClick={() => setShowDetailModal(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{ marginBottom: 16 }}>
                <h2 style={{ fontSize: 18, color: "#2D3436", marginBottom: 8 }}>{showDetailModal.title}</h2>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 16 }}>
                  <span className="task-tag type">{showDetailModal.type}</span>
                  <span className="task-tag level">{showDetailModal.level}</span>
                  {showDetailModal.urgent && <span className="task-tag urgent">🔥 急招</span>}
                  <span style={{ fontSize: 13, color: "#636E72" }}>🕐 周期：{showDetailModal.deadline}</span>
                  <span style={{ marginLeft: "auto", fontSize: 18, fontWeight: 700, color: "#6C5CE7" }}>¥{showDetailModal.budget}</span>
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <h4 style={{ fontSize: 14, color: "#2D3436", marginBottom: 8 }}>任务描述</h4>
                <p style={{ fontSize: 14, color: "#636E72", lineHeight: 1.6, whiteSpace: "pre-wrap", background: "#F8F9FA", padding: 12, borderRadius: 8 }}>
                  {showDetailModal.desc}
                </p>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E0E0E0", paddingTop: 16 }}>
                <div style={{ fontSize: 13, color: "#636E72" }}>当前已有 <strong style={{ color: "#2D3436" }}>{showDetailModal.applicants}</strong> 人报名</div>
                <div style={{ display: "flex", gap: 12 }}>
                  <button
                    style={{
                      padding: "8px 20px",
                      borderRadius: 8,
                      border: "1px solid #E0E0E0",
                      background: "white",
                      cursor: "pointer",
                      fontSize: 14,
                    }}
                    onClick={() => setShowDetailModal(null)}
                  >
                    关闭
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
                      const taskId = showDetailModal.id;
                      setShowDetailModal(null);
                      setShowApplyModal(taskId);
                    }}
                  >
                    立即报名
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Apply Modal */}
      {showApplyModal !== null && (
        <div className="modal-overlay" onClick={() => setShowApplyModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>📝 报名任务</h3>
              <button className="modal-close" onClick={() => setShowApplyModal(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{ fontSize: 14, color: "#636E72", marginBottom: 16 }}>
                你正在报名：
                <strong style={{ color: "#2D3436" }}>
                  {tasks.find((t) => t.id === showApplyModal)?.title}
                </strong>
                <span style={{ float: "right", color: "#6C5CE7", fontWeight: 700 }}>
                  ¥{tasks.find((t) => t.id === showApplyModal)?.budget}
                </span>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#555" }}>
                  自我介绍 / 作品链接
                </label>
                <textarea
                  placeholder="介绍一下你的相关经验和作品集..."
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
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#555" }}>
                  预期完成时间
                </label>
                <select
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: "1px solid #E0E0E0",
                    borderRadius: 8,
                    fontSize: 14,
                    outline: "none",
                    background: "white",
                  }}
                >
                  <option>按任务要求时间完成</option>
                  <option>比要求提前 1-2 天</option>
                  <option>需要延长 1-2 天</option>
                </select>
              </div>
              <div
                style={{
                  background: "rgba(0,184,148,0.05)",
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 16,
                  fontSize: 13,
                  color: "#636E72",
                }}
              >
                💡 提交报名后，任务发布者将在 24 小时内审核。审核通过后，平台将冻结任务赏金，确保你的权益。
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
                  onClick={() => setShowApplyModal(null)}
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
                    setShowApplyModal(null);
                    showToast("报名成功！请等待发布者审核", "success");
                  }}
                >
                  提交报名
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
