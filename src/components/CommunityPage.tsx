"use client";

import { useState, useEffect } from "react";
import EventsPage from "@/components/EventsPage";

interface CommunityPageProps {
  showToast: (message: string, type?: string) => void;
}

interface PostData {
  id: number;
  author: string;
  avatar: string;
  role: string;
  badge?: string;
  time: string;
  title: string;
  excerpt: string;
  tags: string[];
  likes: number;
  comments: number;
  shares: number;
  liked: boolean;
}

interface LeaderboardData {
  rank: number;
  name: string;
  points: number;
  avatar: string;
}

interface ActivityData {
  icon: string;
  bg: string;
  text: string;
  time: string;
}

const hotTags = ["全部", "AI工具", "创业分享", "效率提升", "工作流", "资源推荐", "求助", "项目招募", "技术干货"];

export default function CommunityPage({ showToast }: CommunityPageProps) {
  const [activeTag, setActiveTag] = useState("全部");
  const [communityTab, setCommunityTab] = useState<"forum" | "events">("forum");
  const [postList, setPostList] = useState<PostData[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardData[]>([]);
  const [activities, setActivities] = useState<ActivityData[]>([]);
  const [loading, setLoading] = useState(true);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostContent, setNewPostContent] = useState("");

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const [postsRes, leaderboardRes, activitiesRes] = await Promise.all([
          fetch('http://localhost:5001/api/community/posts', { cache: 'no-store' }),
          fetch('http://localhost:5001/api/community/leaderboard', { cache: 'no-store' }),
          fetch('http://localhost:5001/api/community/activities', { cache: 'no-store' })
        ]);
        
        if (isMounted) {
          if (postsRes.ok) setPostList(await postsRes.json());
          if (leaderboardRes.ok) setLeaderboard(await leaderboardRes.json());
          if (activitiesRes.ok) setActivities(await activitiesRes.json());
        }
      } catch (error) {
        console.error("Error fetching community data:", error);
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

  const toggleLike = (postId: number) => {
    setPostList((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
      )
    );
  };

  const handleCreatePost = () => {
    if (!newPostTitle.trim()) return;
    const newPost: PostData = {
      id: Date.now(),
      author: "SuperBuilder",
      avatar: "linear-gradient(135deg, #6C5CE7, #A29BFE)",
      role: "AI原生创业者",
      badge: "🆕 刚刚发布",
      time: "刚刚",
      title: newPostTitle,
      excerpt: newPostContent,
      tags: ["新帖"],
      likes: 0,
      comments: 0,
      shares: 0,
      liked: false,
    };
    setPostList([newPost, ...postList]);
    setShowCreateModal(false);
    setNewPostTitle("");
    setNewPostContent("");
    showToast("帖子发布成功！+20 社区积分", "success");
  };

  const rankClass = (rank: number) => {
    if (rank === 1) return "gold";
    if (rank === 2) return "silver";
    if (rank === 3) return "bronze";
    return "";
  };

  if (loading) {
    return <div style={{ padding: 40, textAlign: 'center' }}>加载中...</div>;
  }

  return (
    <div>
      {/* Header */}
      <div className="main-header">
        <div>
          <h2>🌐 社区</h2>
          <p>{communityTab === "forum" ? "与超级个体们一起交流、分享、协作" : "参与线上线下精彩活动，结识更多同频伙伴"}</p>
        </div>
        <div className="header-actions">
          <div className="search-bar">
            <span>🔍</span>
            <input type="text" placeholder={communityTab === "forum" ? "搜索社区内容..." : "搜索活动名称或城市..."} />
          </div>
          {communityTab === "forum" ? (
            <button className="header-btn primary" onClick={() => setShowCreateModal(true)}>
              ✏️ 发布帖子
            </button>
          ) : (
            <button className="header-btn outline" onClick={() => showToast("活动日历已导出", "success")}>
              📅 导出日历
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="content-area" style={{ paddingTop: 0, paddingLeft: 30 }}>
        {/* Tabs aligned with content */}
        <div className="sub-tabs" style={{ margin: "0 0 20px 0", gap: 12 }}>
          <button
            className={`sub-tab ${communityTab === "forum" ? "active" : ""}`}
            onClick={() => setCommunityTab("forum")}
            style={{
              borderRadius: 12,
              padding: "10px 24px",
              fontSize: 16,
              fontWeight: 600,
              borderWidth: 1,
              borderStyle: "solid",
              borderColor: communityTab === "forum" ? "var(--primary)" : "#E0E0E0",
              background: communityTab === "forum" ? "var(--primary)" : "white",
              color: communityTab === "forum" ? "white" : "var(--dark)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            💬 论坛
          </button>
          <button
            className={`sub-tab ${communityTab === "events" ? "active" : ""}`}
            onClick={() => setCommunityTab("events")}
            style={{
              borderRadius: 12,
              padding: "10px 24px",
              fontSize: 16,
              fontWeight: 600,
              borderWidth: 1,
              borderStyle: "solid",
              borderColor: communityTab === "events" ? "var(--primary)" : "#E0E0E0",
              background: communityTab === "events" ? "var(--primary)" : "white",
              color: communityTab === "events" ? "white" : "var(--dark)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            🎟️ 活动
          </button>
        </div>

        {communityTab === "forum" ? (
          <div className="community-layout">
          {/* Left: Post Feed */}
          <div>
            {/* Filter bar */}
            <div className="filter-bar">
              {hotTags.map((tag) => (
                <button
                  key={tag}
                  className={`filter-chip ${activeTag === tag ? "active" : ""}`}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Post list */}
            {postList.map((post) => (
              <div key={post.id} className="post-card">
                <div className="post-header">
                  <div
                    className="post-avatar"
                    style={{ background: post.avatar }}
                  >
                    {post.author[0]}
                  </div>
                  <div>
                    <div className="post-author">{post.author}</div>
                    <div className="post-meta">
                      <span>{post.role}</span>
                      <span>·</span>
                      <span>{post.time}</span>
                      {post.badge && (
                        <span className="post-badge">{post.badge}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="post-title">{post.title}</div>
                <div className="post-excerpt">{post.excerpt}</div>
                <div className="post-tags">
                  {post.tags.map((tag) => (
                    <span key={tag} className="post-tag highlight">{tag}</span>
                  ))}
                </div>
                <div className="post-actions">
                  <span
                    className={`post-action ${post.liked ? "liked" : ""}`}
                    onClick={() => toggleLike(post.id)}
                  >
                    {post.liked ? "❤️" : "🤍"} {post.likes}
                  </span>
                  <span className="post-action">💬 {post.comments}</span>
                  <span className="post-action">🔗 {post.shares}</span>
                  <span className="post-action" onClick={() => showToast("已收藏该帖子", "info")}>🔖 收藏</span>
                  <span className="post-action" onClick={() => showToast("+5 社区积分（贡献值）", "success")}>🎁 打赏</span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Sidebar */}
          <div>
            {/* 积分获取指南 */}
            <div className="card" style={{ marginBottom: 20 }}>
              <div className="card-header">
                <h3>💎 积分获取指南</h3>
              </div>
              <div className="card-body" style={{ padding: "16px 20px" }}>
                <div className="points-history-item" style={{ padding: "8px 0" }}>
                  <div className="points-history-icon" style={{ background: "rgba(108,92,231,0.1)" }}>📝</div>
                  <div className="points-history-detail">
                    <div className="points-history-action">发布帖子</div>
                    <div className="points-history-time">+20 积分/篇</div>
                  </div>
                </div>
                <div className="points-history-item" style={{ padding: "8px 0" }}>
                  <div className="points-history-icon" style={{ background: "rgba(0,206,201,0.1)" }}>💬</div>
                  <div className="points-history-detail">
                    <div className="points-history-action">评论/回复</div>
                    <div className="points-history-time">+5 积分/条</div>
                  </div>
                </div>
                <div className="points-history-item" style={{ padding: "8px 0" }}>
                  <div className="points-history-icon" style={{ background: "rgba(253,121,168,0.1)" }}>👍</div>
                  <div className="points-history-detail">
                    <div className="points-history-action">被点赞/收藏</div>
                    <div className="points-history-time">+3 积分/次</div>
                  </div>
                </div>
                <div className="points-history-item" style={{ padding: "8px 0" }}>
                  <div className="points-history-icon" style={{ background: "rgba(0,184,148,0.1)" }}>🎯</div>
                  <div className="points-history-detail">
                    <div className="points-history-action">完成任务</div>
                    <div className="points-history-time">+50~500 积分</div>
                  </div>
                </div>
                <div className="points-history-item" style={{ padding: "8px 0" }}>
                  <div className="points-history-icon" style={{ background: "rgba(253,203,110,0.2)" }}>🏆</div>
                  <div className="points-history-detail">
                    <div className="points-history-action">精华帖/推荐</div>
                    <div className="points-history-time">+200 积分</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 社区排行榜 */}
            <div className="card" style={{ marginBottom: 20 }}>
              <div className="card-header">
                <h3>🏆 积分排行榜</h3>
                <span className="section-link">查看全部 →</span>
              </div>
              <div className="card-body" style={{ padding: "12px 20px" }}>
                {leaderboard.map((user) => (
                  <div key={user.rank} className="leaderboard-item">
                    <span className={`leaderboard-rank ${rankClass(user.rank)}`}>
                      {user.rank === 1 ? "🥇" : user.rank === 2 ? "🥈" : user.rank === 3 ? "🥉" : `#${user.rank}`}
                    </span>
                    <div className="leaderboard-avatar" style={{ background: user.avatar }}>
                      {user.name[0]}
                    </div>
                    <span className="leaderboard-name">{user.name}</span>
                    <span className="leaderboard-points">{user.points.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 动态 */}
            <div className="card">
              <div className="card-header">
                <h3>⚡ 社区动态</h3>
              </div>
              <div className="card-body" style={{ padding: "12px 20px" }}>
                {activities.map((act, i) => (
                  <div key={i} className="activity-item">
                    <div className="activity-icon" style={{ background: act.bg }}>{act.icon}</div>
                    <div className="activity-content">
                      <div className="activity-text" dangerouslySetInnerHTML={{ __html: act.text }} />
                      <div className="activity-time">{act.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </div>
        ) : (
          <EventsPage showToast={showToast} embedded />
        )}
      </div>

      {/* Create Post Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>📝 发布新帖子</h3>
              <button className="modal-close" onClick={() => setShowCreateModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#555" }}>
                  帖子标题
                </label>
                <input
                  type="text"
                  placeholder="给你的帖子起个标题..."
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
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
                  帖子内容
                </label>
                <textarea
                  placeholder="分享你的经验、问题或想法..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  rows={5}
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
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                <span style={{ fontSize: 12, padding: "4px 10px", borderRadius: 6, background: "#F0F0F0", cursor: "pointer" }}># 添加标签</span>
                <span style={{ fontSize: 12, padding: "4px 10px", borderRadius: 6, background: "rgba(108,92,231,0.1)", color: "#6C5CE7" }}># AI工具</span>
                <span style={{ fontSize: 12, padding: "4px 10px", borderRadius: 6, background: "rgba(0,206,201,0.1)", color: "#00CEC9" }}># 创业分享</span>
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
                  onClick={() => setShowCreateModal(false)}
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
                  onClick={handleCreatePost}
                >
                  发布 +20 积分
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
