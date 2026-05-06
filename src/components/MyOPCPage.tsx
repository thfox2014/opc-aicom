"use client";
import { useState, useEffect } from "react";

interface MyOPCPageProps {
  showToast: (message: string, type?: string) => void;
}

interface AccountData {
  points: number;
  points_discount: string;
  coupons: number;
  coupons_expiring: number;
  compute_hours: number;
  compute_gpu: string;
  vip_level: string;
  vip_days_left: number;
}

interface TaskData {
  title: string;
  progress: string;
  status: string;
  deadline: string;
}

interface BusinessData {
  status: string;
  running_count: number;
  total_revenue: string;
  today_revenue: string;
  total_orders: number;
  pending_settlement: string;
  conversion_rate: string;
  avg_order_value: string;
}

interface PostData {
  title: string;
  views: number;
  likes: number;
  comments: number;
}

export default function MyOPCPage({ showToast }: MyOPCPageProps) {
  const [account, setAccount] = useState<AccountData | null>(null);
  const [tasks, setTasks] = useState<TaskData[]>([]);
  const [business, setBusiness] = useState<BusinessData | null>(null);
  const [posts, setPosts] = useState<PostData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const [accountRes, tasksRes, businessRes, postsRes] = await Promise.all([
          fetch('http://localhost:5001/api/my-opc/account', { cache: 'no-store' }),
          fetch('http://localhost:5001/api/my-opc/tasks', { cache: 'no-store' }),
          fetch('http://localhost:5001/api/my-opc/business', { cache: 'no-store' }),
          fetch('http://localhost:5001/api/my-opc/posts', { cache: 'no-store' })
        ]);
        
        if (isMounted) {
          if (accountRes.ok) setAccount(await accountRes.json());
          if (tasksRes.ok) setTasks(await tasksRes.json());
          if (businessRes.ok) setBusiness(await businessRes.json());
          if (postsRes.ok) setPosts(await postsRes.json());
        }
      } catch (error) {
        console.error("Error fetching My OPC data:", error);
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

  if (loading || !account || !business) {
    return <div style={{ padding: 40, textAlign: 'center' }}>加载中...</div>;
  }

  return (
    <div>
      <div className="main-header">
        <div>
          <h2>🏢 我的OPC</h2>
          <p>一站式管理您的数字资产、AI员工与个人业务</p>
        </div>
        <div className="header-actions">
          <button className="header-btn primary" onClick={() => showToast("正在唤醒新AI员工", "info")}>
            ➕ 唤醒AI员工
          </button>
        </div>
      </div>

      {/* 概览数据 */}

      <div className="content-area" style={{ paddingTop: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        
        {/* OPC账户 */}
        <div className="card">
          <div className="card-header">
            <h3>💳 OPC账户</h3>
            <span className="section-link">资产明细 →</span>
          </div>
          <div className="card-body" style={{ padding: "20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div style={{ background: "#F8F9FA", borderRadius: "12px", padding: "16px", border: "1px solid #F0F0F0", transition: "all 0.2s", cursor: "pointer" }} onMouseEnter={(e) => e.currentTarget.style.borderColor = "#A29BFE"} onMouseLeave={(e) => e.currentTarget.style.borderColor = "#F0F0F0"}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", color: "#636E72", fontSize: "13px", fontWeight: 500 }}>
                  <span>💎</span> 社区积分
                </div>
                <div style={{ fontSize: "26px", fontWeight: "bold", color: "#6C5CE7" }}>{account.points.toLocaleString()}</div>
                <div style={{ fontSize: "12px", color: "#00B894", marginTop: "6px" }}>可抵扣 ¥{account.points_discount}</div>
              </div>
              
              <div style={{ background: "#F8F9FA", borderRadius: "12px", padding: "16px", border: "1px solid #F0F0F0", transition: "all 0.2s", cursor: "pointer" }} onMouseEnter={(e) => e.currentTarget.style.borderColor = "#A29BFE"} onMouseLeave={(e) => e.currentTarget.style.borderColor = "#F0F0F0"}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", color: "#636E72", fontSize: "13px", fontWeight: 500 }}>
                  <span>🎟️</span> 优惠券
                </div>
                <div style={{ fontSize: "26px", fontWeight: "bold", color: "#2D3436" }}>{account.coupons} <span style={{fontSize: "14px", fontWeight: "normal", color: "#636E72"}}>张</span></div>
                <div style={{ fontSize: "12px", color: "#E17055", marginTop: "6px" }}>{account.coupons_expiring}张即将过期</div>
              </div>

              <div style={{ background: "#F8F9FA", borderRadius: "12px", padding: "16px", border: "1px solid #F0F0F0", transition: "all 0.2s", cursor: "pointer" }} onMouseEnter={(e) => e.currentTarget.style.borderColor = "#A29BFE"} onMouseLeave={(e) => e.currentTarget.style.borderColor = "#F0F0F0"}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", color: "#636E72", fontSize: "13px", fontWeight: 500 }}>
                  <span>🖥️</span> 算力时长
                </div>
                <div style={{ fontSize: "26px", fontWeight: "bold", color: "#2D3436" }}>{account.compute_hours} <span style={{fontSize: "14px", fontWeight: "normal", color: "#636E72"}}>小时</span></div>
                <div style={{ fontSize: "12px", color: "#636E72", marginTop: "6px" }}>可用 GPU {account.compute_gpu}</div>
              </div>

              <div style={{ background: "linear-gradient(135deg, #FFF9E6, #FFF0C2)", borderRadius: "12px", padding: "16px", border: "1px solid #FDE49B", transition: "all 0.2s", cursor: "pointer" }} onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"} onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", color: "#B8952E", fontSize: "13px", fontWeight: 600 }}>
                  <span>👑</span> 会员特权
                </div>
                <div style={{ fontSize: "26px", fontWeight: "bold", color: "#D49A00" }}>{account.vip_level}</div>
                <div style={{ fontSize: "12px", color: "#B8952E", marginTop: "6px" }}>还有 {account.vip_days_left} 天到期</div>
              </div>
            </div>
          </div>
        </div>

        {/* 我的任务 */}
        <div className="card">
          <div className="card-header">
            <h3>📋 我的任务</h3>
            <span className="section-link">任务大厅 →</span>
          </div>
          <div className="card-body" style={{ padding: "16px 20px" }}>
            {tasks.map((task, i) => (
              <div key={i} style={{ padding: "12px 0", borderBottom: i < tasks.length - 1 ? "1px solid #F0F0F0" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{task.title}</span>
                  <span style={{ fontSize: 12, color: "#E17055" }}>{task.deadline}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ flex: 1, background: "#F0F0F0", height: 6, borderRadius: 3, marginRight: 12, overflow: "hidden" }}>
                    <div style={{ background: "#6C5CE7", height: "100%", width: task.progress }}></div>
                  </div>
                  <span style={{ fontSize: 12, color: "#636E72" }}>{task.status} {task.progress}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 我的业务看板 */}
        <div className="card">
          <div className="card-header">
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ background: "rgba(253,121,168,0.1)", padding: "4px", borderRadius: "8px", display: "flex" }}>
                <span style={{ fontSize: "16px" }}>🏢</span>
              </div>
              <h3 style={{ margin: 0, display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "18px", fontWeight: "bold" }}>{business.running_count}</span>
                <span style={{ fontSize: "14px", color: "#636E72", fontWeight: "normal" }}>我的业务</span>
                <span style={{ fontSize: "12px", color: "#00B894", background: "rgba(0,184,148,0.1)", padding: "2px 6px", borderRadius: "4px", fontWeight: "normal" }}>{business.status}</span>
              </h3>
            </div>
            <span className="section-link">提现/明细 →</span>
          </div>
          <div className="card-body" style={{ padding: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* 总收益大卡片 */}
              <div style={{ background: "linear-gradient(135deg, #6C5CE7, #A29BFE)", borderRadius: "12px", padding: "20px", color: "white" }}>
                <div style={{ fontSize: "14px", opacity: 0.9, marginBottom: "8px" }}>累计总收益 (元)</div>
                <div style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "12px", letterSpacing: "1px" }}>¥ {business.total_revenue}</div>
                <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: "12px", fontSize: "13px" }}>
                  <div>
                    <span style={{ opacity: 0.8 }}>今日收益: </span>
                    <span style={{ fontWeight: "600", color: "#FDCB6E" }}>+¥ {business.today_revenue}</span>
                  </div>
                  <div>
                    <span style={{ opacity: 0.8 }}>累计订单: </span>
                    <span style={{ fontWeight: "600" }}>{business.total_orders.toLocaleString()} 单</span>
                  </div>
                </div>
              </div>
              
              {/* 近期数据横向小卡片 */}
              <div style={{ display: "flex", gap: "12px" }}>
                <div style={{ flex: 1, background: "#F8F9FA", borderRadius: "8px", padding: "12px", textAlign: "center" }}>
                  <div style={{ fontSize: "12px", color: "#636E72", marginBottom: "6px" }}>待结算金额</div>
                  <div style={{ fontSize: "16px", fontWeight: "600", color: "#2D3436" }}>¥ {business.pending_settlement}</div>
                </div>
                <div style={{ flex: 1, background: "#F8F9FA", borderRadius: "8px", padding: "12px", textAlign: "center" }}>
                  <div style={{ fontSize: "12px", color: "#636E72", marginBottom: "6px" }}>订单转化率</div>
                  <div style={{ fontSize: "16px", fontWeight: "600", color: "#00B894" }}>{business.conversion_rate}</div>
                </div>
                <div style={{ flex: 1, background: "#F8F9FA", borderRadius: "8px", padding: "12px", textAlign: "center" }}>
                  <div style={{ fontSize: "12px", color: "#636E72", marginBottom: "6px" }}>平均客单价</div>
                  <div style={{ fontSize: "16px", fontWeight: "600", color: "#2D3436" }}>¥ {business.avg_order_value}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 我的帖子 */}
        <div className="card">
          <div className="card-header">
            <h3>📝 我的帖子</h3>
            <span className="section-link">前往社区 →</span>
          </div>
          <div className="card-body" style={{ padding: "16px 20px" }}>
            {posts.map((post, i) => (
              <div key={i} style={{ padding: "12px 0", borderBottom: i < posts.length - 1 ? "1px solid #F0F0F0" : "none" }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {post.title}
                </div>
                <div style={{ display: "flex", gap: "16px", fontSize: 12, color: "#636E72" }}>
                  <span>👁️ {post.views}</span>
                  <span>❤️ {post.likes}</span>
                  <span>💬 {post.comments}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
