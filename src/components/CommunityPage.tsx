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
          <div className="community-layout" style={{ gridTemplateColumns: "1fr" }}>
          {/* Main: Post Feed */}
          <div style={{ width: "100%", paddingRight: 20 }}>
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

            {/* Kickstarter-style Project Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24, marginTop: 16 }}>
              {postList.map((post) => (
                <div key={post.id} style={{
                  background: "#FFFFFF",
                  borderRadius: 16,
                  border: "1px solid #E2E8F0",
                  overflow: "hidden",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)";
                }}>
                  {/* Cover Image Placeholder */}
                  <div style={{ height: 180, background: "linear-gradient(135deg, #F1F5F9 0%, #E2E8F0 100%)", position: "relative" }}>
                    <div style={{ position: "absolute", bottom: 12, right: 12, background: "#10B981", color: "white", padding: "4px 10px", borderRadius: 4, fontSize: 12, fontWeight: "bold" }}>
                      筹备中 / 热议
                    </div>
                  </div>
                  
                  {/* Content Area */}
                  <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", background: post.avatar, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 18, flexShrink: 0 }}>
                        {post.author[0]}
                      </div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ margin: "0 0 4px 0", fontSize: 16, color: "#0F172A", lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                          {post.title}
                        </h3>
                        <p style={{ margin: 0, fontSize: 13, color: "#64748B" }}>by {post.author}</p>
                      </div>
                      <button style={{ background: "none", border: "none", color: "#94A3B8", cursor: "pointer", padding: 4 }}>
                        <i className="far fa-bookmark"></i>
                      </button>
                    </div>
                    
                    <p style={{ margin: "0 0 16px 0", fontSize: 14, color: "#475569", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", flex: 1 }}>
                      {post.excerpt}
                    </p>
                    
                    <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
                      {post.tags.map(tag => (
                        <span key={tag} style={{ background: "#F1F5F9", color: "#475569", padding: "2px 8px", borderRadius: 4, fontSize: 12 }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid #F1F5F9", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#64748B", fontSize: 13 }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <i className="far fa-clock"></i> {post.time}
                      </span>
                      <div style={{ display: "flex", gap: 12 }}>
                        <span onClick={(e) => { e.stopPropagation(); toggleLike(post.id); }} style={{ cursor: "pointer", color: post.liked ? "#EF4444" : "inherit" }}>
                          <i className={`${post.liked ? "fas" : "far"} fa-heart`}></i> {post.likes}
                        </span>
                        <span><i className="far fa-comment"></i> {post.comments}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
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
