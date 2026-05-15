"use client";

import { useState } from "react";

interface OPCWorkbenchPageProps {
  showToast: (message: string, type?: string) => void;
  onBack?: () => void;
}

const agents = [
  { id: 1, name: "战略分析师", role: "Strategy Agent", color: "#6C5CE7", status: "active" },
  { id: 2, name: "内容创作师", role: "Content Writer", color: "#FDCB6E", status: "waiting" },
  { id: 3, name: "设计排版师", role: "Design Agent", color: "#FD79A8", status: "idle" },
  { id: 4, name: "社媒运营官", role: "Social Media", color: "#00B894", status: "idle" },
  { id: 5, name: "研究助理", role: "Research Agent", color: "#00CEC9", status: "active" },
  { id: 6, name: "数据分析师", role: "Data Analyst", color: "#E17055", status: "idle" },
];

// Removed workflows constant

const projectGroups = [
  { 
    id: 1, 
    name: "科技感海报设计群", 
    client: "星巴克", 
    unread: 2, 
    icon: "🎨", 
    bg: "rgba(225, 112, 85, 0.1)", 
    color: "#E17055",
    members: ["比特", "小O", "客户代表", "OPC服务"]
  },
  { 
    id: 2, 
    name: "电商小程序开发群", 
    client: "Nike", 
    unread: 0, 
    icon: "💻", 
    bg: "rgba(0, 206, 201, 0.1)", 
    color: "#00CEC9",
    members: ["比特", "小O", "品牌方", "前端架构师", "OPC服务"]
  },
  { 
    id: 3, 
    name: "短视频脚本讨论组", 
    client: "L'Oreal", 
    unread: 5, 
    icon: "🎬", 
    bg: "rgba(253, 203, 110, 0.1)", 
    color: "#FDCB6E",
    members: ["比特", "小O", "媒介总监", "OPC服务"]
  },
];

export default function OPCWorkbenchPage({ showToast, onBack }: OPCWorkbenchPageProps) {
  const [inputText, setInputText] = useState("");
  const [activeChannelId, setActiveChannelId] = useState<string | number>("opc");
  const [isInternalTeamExpanded, setIsInternalTeamExpanded] = useState(true);

  const handleSend = () => {
    if (!inputText.trim()) return;
    showToast(activeChannelId === 'opc' ? "指令已下达，Agent 团队开始协作" : "消息已发送至群聊", "success");
    setInputText("");
  };

  const activeGroup = projectGroups.find(g => g.id === activeChannelId);

  const renderProjectChat = () => {
    if (!activeGroup) return null;

    let chatContent = null;

    if (activeGroup.id === 1) {
      chatContent = (
        <>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', background: '#34495E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>👤</div>
              <div style={{ fontWeight: 600, color: '#FFFFFF' }}>客户代表 ({activeGroup.client}) <span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginLeft: '8px' }}>10:00</span></div>
            </div>
            <div style={{ marginLeft: '44px', background: '#1E1F2E', border: '1px solid #2D3047', padding: '16px', borderRadius: '0 16px 16px 16px', color: '#E2E8F0', lineHeight: 1.6 }}>
              我们的新品下周要上了，需要3张海报，主打科技感和AI芯片元素，尽快安排。
            </div>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg, #00B894, #00CEC9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🤖</div>
              <div style={{ fontWeight: 600, color: '#00B894' }}>比特 (AI管家) <span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginLeft: '8px' }}>10:01</span></div>
            </div>
            <div style={{ marginLeft: '44px', background: 'rgba(0,184,148,0.1)', border: '1px solid rgba(0,184,148,0.2)', padding: '16px', borderRadius: '0 16px 16px 16px', color: '#E2E8F0', lineHeight: 1.6 }}>
              收到您的需求。已为您生成《科技感海报设计》PRD，包含3张高清海报，智能估价 1200 积分，预计 2 天交付。<br/><span style={{ color: '#00B894' }}>@小O</span> 请匹配 OPC 资源。
            </div>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg, #FDCB6E, #E17055)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🤖</div>
              <div style={{ fontWeight: 600, color: '#FDCB6E' }}>小O (OPC助手) <span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginLeft: '8px' }}>10:02</span></div>
            </div>
            <div style={{ marginLeft: '44px', background: 'rgba(253,203,110,0.1)', border: '1px solid rgba(253,203,110,0.2)', padding: '16px', borderRadius: '0 16px 16px 16px', color: '#E2E8F0', lineHeight: 1.6 }}>
              收到！已匹配到 OPC设计组。<br/><span style={{ color: '#FDCB6E' }}>@OPC服务</span> 请确认排期。
            </div>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px', flexDirection: 'row-reverse' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>💼</div>
              <div style={{ fontWeight: 600, color: '#FFFFFF' }}><span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginRight: '8px' }}>10:05</span> OPC服务 (你)</div>
            </div>
            <div style={{ marginRight: '44px', background: '#6C5CE7', border: '1px solid #5A4FCF', padding: '16px', borderRadius: '16px 0 16px 16px', color: '#FFFFFF', lineHeight: 1.6, textAlign: 'right' }}>
              没问题，已安排设计师，今天下午出初稿。
            </div>
          </div>
        </>
      );
    } else if (activeGroup.id === 2) {
      chatContent = (
        <>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', background: '#34495E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>👤</div>
              <div style={{ fontWeight: 600, color: '#FFFFFF' }}>品牌方 ({activeGroup.client}) <span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginLeft: '8px' }}>14:20</span></div>
            </div>
            <div style={{ marginLeft: '44px', background: '#1E1F2E', border: '1px solid #2D3047', padding: '16px', borderRadius: '0 16px 16px 16px', color: '#E2E8F0', lineHeight: 1.6 }}>
              小程序需要加上会员积分系统，大概多久能做完？
            </div>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg, #00B894, #00CEC9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🤖</div>
              <div style={{ fontWeight: 600, color: '#00B894' }}>比特 (AI管家) <span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginLeft: '8px' }}>14:21</span></div>
            </div>
            <div style={{ marginLeft: '44px', background: 'rgba(0,184,148,0.1)', border: '1px solid rgba(0,184,148,0.2)', padding: '16px', borderRadius: '0 16px 16px 16px', color: '#E2E8F0', lineHeight: 1.6 }}>
              已分析需求。由于涉及后端数据库与前端 UI 修改，预算变更为 5000 积分，周期 5 个工作日。<br/><span style={{ color: '#00B894' }}>@小O</span> 请确认技术栈。
            </div>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg, #FDCB6E, #E17055)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🤖</div>
              <div style={{ fontWeight: 600, color: '#FDCB6E' }}>小O (OPC助手) <span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginLeft: '8px' }}>14:22</span></div>
            </div>
            <div style={{ marginLeft: '44px', background: 'rgba(253,203,110,0.1)', border: '1px solid rgba(253,203,110,0.2)', padding: '16px', borderRadius: '0 16px 16px 16px', color: '#E2E8F0', lineHeight: 1.6 }}>
              匹配到前端架构师与后端研发。<br/><span style={{ color: '#FDCB6E' }}>@前端架构师</span> 请评估。
            </div>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px', flexDirection: 'row-reverse' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>💻</div>
              <div style={{ fontWeight: 600, color: '#FFFFFF' }}><span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginRight: '8px' }}>14:30</span> 前端架构师 (OPC)</div>
            </div>
            <div style={{ marginRight: '44px', background: '#6C5CE7', border: '1px solid #5A4FCF', padding: '16px', borderRadius: '16px 0 16px 16px', color: '#FFFFFF', lineHeight: 1.6, textAlign: 'right' }}>
              接口文档已经看过了，本周五可以给测试版。
            </div>
          </div>
        </>
      );
    } else {
      chatContent = (
        <>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', background: '#34495E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>👤</div>
              <div style={{ fontWeight: 600, color: '#FFFFFF' }}>媒介总监 ({activeGroup.client}) <span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginLeft: '8px' }}>09:15</span></div>
            </div>
            <div style={{ marginLeft: '44px', background: '#1E1F2E', border: '1px solid #2D3047', padding: '16px', borderRadius: '0 16px 16px 16px', color: '#E2E8F0', lineHeight: 1.6 }}>
              需要三个关于美妆的短视频脚本，节奏要快，前3秒要抓住眼球。
            </div>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg, #00B894, #00CEC9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🤖</div>
              <div style={{ fontWeight: 600, color: '#00B894' }}>比特 (AI管家) <span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginLeft: '8px' }}>09:16</span></div>
            </div>
            <div style={{ marginLeft: '44px', background: 'rgba(0,184,148,0.1)', border: '1px solid rgba(0,184,148,0.2)', padding: '16px', borderRadius: '0 16px 16px 16px', color: '#E2E8F0', lineHeight: 1.6 }}>
              PRD已更新：短视频脚本 x3，包含分镜提示，智能估价 800 积分。<br/><span style={{ color: '#00B894' }}>@小O</span> 请分配资源。
            </div>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg, #FDCB6E, #E17055)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🤖</div>
              <div style={{ fontWeight: 600, color: '#FDCB6E' }}>小O (OPC助手) <span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginLeft: '8px' }}>09:17</span></div>
            </div>
            <div style={{ marginLeft: '44px', background: 'rgba(253,203,110,0.1)', border: '1px solid rgba(253,203,110,0.2)', padding: '16px', borderRadius: '0 16px 16px 16px', color: '#E2E8F0', lineHeight: 1.6 }}>
              匹配到 OPC 编导组。
            </div>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px', flexDirection: 'row-reverse' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>💼</div>
              <div style={{ fontWeight: 600, color: '#FFFFFF' }}><span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginRight: '8px' }}>09:40</span> OPC服务 (你)</div>
            </div>
            <div style={{ marginRight: '44px', background: '#6C5CE7', border: '1px solid #5A4FCF', padding: '16px', borderRadius: '16px 0 16px 16px', color: '#FFFFFF', lineHeight: 1.6, textAlign: 'right' }}>
              好的，第一个脚本的草稿已经发到文件库了，请查收。
            </div>
          </div>
        </>
      );
    }

    return (
      <>
        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #2A2B3C', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: 48, height: 48, borderRadius: '12px', background: activeGroup.bg, color: activeGroup.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>
              {activeGroup.icon}
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 600, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '8px' }}>
                {activeGroup.name}
              </div>
              <div style={{ fontSize: 13, color: '#718096', marginTop: '4px' }}>
                甲方: {activeGroup.client} · {activeGroup.members.length} 位成员
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button style={{ background: '#1E1F2E', border: '1px solid #2D3047', color: '#A0AEC0', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>查看合同</button>
            <button style={{ background: '#1E1F2E', border: '1px solid #2D3047', color: '#A0AEC0', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>需求文档</button>
          </div>
        </div>

        {/* Chat Area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {chatContent}
        </div>

        {/* Input Area */}
        <div style={{ padding: '24px', background: 'linear-gradient(to top, #13141F 80%, transparent)' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={`在 ${activeGroup.name} 中发送消息...`} 
              style={{ flex: 1, background: '#1E1F2E', border: '1px solid #2D3047', borderRadius: '12px', padding: '16px 20px', color: '#FFFFFF', fontSize: 14, outline: 'none' }}
            />
            <button 
              onClick={handleSend}
              style={{ background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)', border: 'none', borderRadius: '12px', padding: '0 24px', color: '#FFFFFF', fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              🚀 发送
            </button>
          </div>
          
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px', overflowX: 'auto' }}>
            <div style={{ background: '#1E1F2E', border: '1px solid #2D3047', padding: '6px 12px', borderRadius: '20px', fontSize: 12, color: '#A0AEC0', cursor: 'pointer' }}>@比特 调整需求</div>
            <div style={{ background: '#1E1F2E', border: '1px solid #2D3047', padding: '6px 12px', borderRadius: '20px', fontSize: 12, color: '#A0AEC0', cursor: 'pointer' }}>@小O 催促进度</div>
            <div style={{ background: '#1E1F2E', border: '1px solid #2D3047', padding: '6px 12px', borderRadius: '20px', fontSize: 12, color: '#A0AEC0', cursor: 'pointer' }}>📎 发送文件</div>
          </div>
        </div>
      </>
    );
  };

  return (
    <div style={{ display: 'flex', height: '100%', background: '#1A1B26', color: '#E2E8F0', fontFamily: 'Inter, sans-serif' }}>
      {/* Left Panel: Agents & Workflows */}
      <div style={{ width: '280px', borderRight: '1px solid #2A2B3C', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid #2A2B3C', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div 
            onClick={onBack}
            style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, cursor: 'pointer', transition: 'all 0.2s' }}
            className="hover-bg-2A2B3C"
            title="返回首页"
          >
            🏠
          </div>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚡</div>
          <h2 style={{ fontSize: 16, fontWeight: 600, margin: 0, color: '#FFFFFF' }}>OPC Command Center</h2>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          
          {/* ================= 上半部分：项目区 ================= */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ fontSize: 11, color: '#A0AEC0', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px', textTransform: 'uppercase', letterSpacing: 1 }}>
              <span>📂</span> 客户项目区 (项目群)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {projectGroups.map(pg => (
                <div 
                  key={pg.id} 
                  onClick={() => setActiveChannelId(pg.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: activeChannelId === pg.id ? '#2A2B3C' : '#242636', borderRadius: '10px', border: activeChannelId === pg.id ? `1px solid ${pg.color}` : '1px solid #2D3047', cursor: 'pointer', transition: 'all 0.2s' }} 
                  className="hover-bg-2A2B3C"
                >
                  <div style={{ width: 36, height: 36, borderRadius: '10px', background: pg.bg, color: pg.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                    {pg.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500, color: '#E2E8F0', marginBottom: '2px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      {pg.name}
                      {pg.unread > 0 && <span style={{ background: '#FD79A8', color: 'white', fontSize: 10, padding: '2px 6px', borderRadius: 10 }}>{pg.unread}</span>}
                    </div>
                    <div style={{ fontSize: 11, color: '#718096', marginBottom: '4px' }}>甲方客户: {pg.client}</div>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {pg.members.map((member, idx) => (
                        <span key={idx} style={{ 
                          fontSize: 10, 
                          background: member === '比特' || member === '小O' ? 'rgba(0, 184, 148, 0.15)' : 'rgba(255, 255, 255, 0.05)', 
                          color: member === '比特' || member === '小O' ? '#00B894' : '#A0AEC0', 
                          padding: '2px 6px', 
                          borderRadius: '4px',
                          border: member === '比特' || member === '小O' ? '1px solid rgba(0, 184, 148, 0.3)' : '1px solid transparent'
                        }}>
                          {member === '比特' || member === '小O' ? '🤖 ' : '👤 '}{member}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ height: 1, background: '#2A2B3C', margin: '0 -20px 24px -20px' }}></div>

          {/* ================= 下半部分：我的OPC团队 ================= */}
          <div 
            onClick={() => setIsInternalTeamExpanded(!isInternalTeamExpanded)}
            style={{ fontSize: 11, color: '#A0AEC0', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textTransform: 'uppercase', letterSpacing: 1, cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>🏢</span> 内部团队沟通群 (OPC)
            </div>
            <span style={{ transform: isInternalTeamExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s', fontSize: 10 }}>▼</span>
          </div>

          {isInternalTeamExpanded && (
            <div>
              {/* CEO */}
              <div style={{ marginBottom: '24px' }}>
                <div 
                  onClick={() => setActiveChannelId('opc')}
                  style={{ background: activeChannelId === 'opc' ? 'linear-gradient(135deg, rgba(108,92,231,0.25), rgba(108,92,231,0.1))' : 'linear-gradient(135deg, rgba(108,92,231,0.15), rgba(108,92,231,0.05))', border: activeChannelId === 'opc' ? '1px solid #6C5CE7' : '1px solid rgba(108,92,231,0.3)', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
                >
                  <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'linear-gradient(135deg, #6C5CE7, #FD79A8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, position: 'relative' }}>
                    🔥
                    <div style={{ position: 'absolute', top: -4, right: -4, background: '#00CEC9', color: '#fff', fontSize: 8, padding: '2px 4px', borderRadius: '4px', fontWeight: 'bold', border: '1px solid #1A1B26' }}>真人</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', marginBottom: '4px' }}>你 (CEO)</div>
                    <div style={{ fontSize: 12, color: '#A29BFE' }}>总指挥</div>
                  </div>
                </div>
              </div>

              {/* AI Agents */}
              <div style={{ marginBottom: '32px' }}>
                <div style={{ fontSize: 11, color: '#A0AEC0', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  AI 虚拟团队
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {agents.map(agent => (
                    <div key={agent.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '10px', cursor: 'pointer', transition: 'background 0.2s' }} className="hover-bg-2A2B3C">
                      <div style={{ width: 36, height: 36, borderRadius: '10px', background: agent.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, position: 'relative' }}>
                        {agent.id === 1 ? '📊' : agent.id === 2 ? '✍️' : agent.id === 3 ? '🎨' : agent.id === 4 ? '📱' : agent.id === 5 ? '🔍' : '📈'}
                        <div style={{ position: 'absolute', top: -4, right: -4, background: '#6C5CE7', color: '#fff', fontSize: 8, padding: '2px 4px', borderRadius: '4px', fontWeight: 'bold', border: '1px solid #1A1B26' }}>BOT</div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 500, color: '#E2E8F0', marginBottom: '2px' }}>{agent.name}</div>
                        <div style={{ fontSize: 11, color: '#718096' }}>{agent.role}</div>
                      </div>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: agent.status === 'active' ? '#00B894' : agent.status === 'waiting' ? '#FDCB6E' : '#4A5568', boxShadow: agent.status === 'active' ? '0 0 8px #00B894' : 'none' }}></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Workflows removed as requested */}
        </div>
      </div>

      {/* Middle Panel: Chat/Commands */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', background: '#13141F' }}>
        {activeChannelId === 'opc' ? (
          <>
            {/* Header */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #2A2B3C', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  💬 # 全员协作频道 <span style={{ fontSize: 12, color: '#A29BFE', background: 'rgba(108,92,231,0.1)', padding: '2px 8px', borderRadius: 12, fontWeight: 400 }}>ChatClaw Mode</span>
                </div>
                <div style={{ fontSize: 13, color: '#718096', marginTop: '6px' }}>用自然语言下达指令，AI Agents 自动协作执行</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: 13, color: '#A0AEC0' }}>
                <span>2026-05-01 14:32</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(0,184,148,0.1)', color: '#00B894', padding: '6px 12px', borderRadius: 20 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00B894' }}></div>
                  系统运行中 · 6 Agents在线
                </div>
              </div>
            </div>

            {/* Chat Area */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
              
              {/* CEO Message */}
              <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg, #6C5CE7, #FD79A8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🔥</div>
                  <div style={{ fontWeight: 600, color: '#FFFFFF' }}>你 (CEO) <span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginLeft: '8px' }}>14:30</span></div>
                </div>
                <div style={{ marginLeft: '44px', background: 'rgba(108,92,231,0.1)', border: '1px solid rgba(108,92,231,0.2)', padding: '20px', borderRadius: '0 16px 16px 16px', color: '#E2E8F0', lineHeight: 1.6 }}>
                  <span style={{ color: '#A29BFE' }}>@所有人</span> 本周需要发布一篇关于&quot;AI Native 一人公司趋势&quot;的深度文章。<br/><br/>
                  <span style={{ color: '#74B9FF' }}>@战略分析师</span> 先做行业趋势扫描，找出3个关键洞察<br/>
                  <span style={{ color: '#00CEC9' }}>@研究助理</span> 搜集最近一个月的相关案例和数据<br/>
                  <span style={{ color: '#FDCB6E' }}>@内容创作师</span> 等前两位完成后，基于素材撰写2500字文章<br/>
                  <span style={{ color: '#FD79A8' }}>@设计排版师</span> 文章完成后制作封面和3张信息图<br/>
                  <span style={{ color: '#00B894' }}>@社媒运营官</span> 最后拆解为小红书/即刻/公众号三个版本
                </div>
              </div>

              {/* Agent Reply */}
              <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '8px', background: '#6C5CE7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>📊</div>
                  <div style={{ fontWeight: 600, color: '#FFFFFF' }}>战略分析师 <span style={{ fontSize: 12, color: '#718096', fontWeight: 400, marginLeft: '8px' }}>14:31</span> <span style={{ fontSize: 11, background: 'rgba(0,184,148,0.1)', color: '#00B894', padding: '2px 6px', borderRadius: 4, marginLeft: 8 }}>✅ 已接收任务</span></div>
                </div>
                <div style={{ marginLeft: '44px', background: '#1E1F2E', border: '1px solid #2D3047', padding: '20px', borderRadius: '0 16px 16px 16px', color: '#CBD5E0', lineHeight: 1.6 }}>
                  收到！开始扫描 AI Native 一人公司趋势...<br/><br/>
                  <span style={{ color: '#A0AEC0' }}>🔍 正在分析：<br/>
                  • Google Trends / 行业报告<br/>
                  • 社交媒体热点话题<br/>
                  • 投融资动态</span><br/><br/>
                  预计5分钟内完成初步扫描，将输出3个关键洞察方向。
                </div>
                
                {/* Progress Bar inside Chat */}
                <div style={{ marginLeft: '44px', marginTop: '12px', background: '#1E1F2E', border: '1px solid #2D3047', padding: '16px', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: 13, color: '#A0AEC0' }}>
                    <span>📊</span> 任务进度
                  </div>
                  <div style={{ fontSize: 13, color: '#E2E8F0', marginBottom: '8px' }}>行业趋势扫描中... 数据源: 12个已接入</div>
                  <div style={{ height: 6, background: '#2D3047', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ width: '65%', height: '100%', background: 'linear-gradient(90deg, #6C5CE7, #A29BFE)' }}></div>
                  </div>
                </div>
              </div>

            </div>

            {/* Input Area */}
            <div style={{ padding: '24px', background: 'linear-gradient(to top, #13141F 80%, transparent)' }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="用自然语言下达指令，例如：@内容创作师 把刚才的文章改写成一封客户邮件..." 
                  style={{ flex: 1, background: '#1E1F2E', border: '1px solid #2D3047', borderRadius: '12px', padding: '16px 20px', color: '#FFFFFF', fontSize: 14, outline: 'none' }}
                />
                <button 
                  onClick={handleSend}
                  style={{ background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)', border: 'none', borderRadius: '12px', padding: '0 24px', color: '#FFFFFF', fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  🚀 发送指令
                </button>
              </div>
              
              {/* Quick Actions */}
              <div style={{ display: 'flex', gap: '12px', marginTop: '16px', overflowX: 'auto' }}>
                <div style={{ background: '#1E1F2E', border: '1px solid #2D3047', padding: '6px 12px', borderRadius: '20px', fontSize: 12, color: '#A0AEC0', cursor: 'pointer' }}>@所有人 汇报进度</div>
                <div style={{ background: '#1E1F2E', border: '1px solid #2D3047', padding: '6px 12px', borderRadius: '20px', fontSize: 12, color: '#A0AEC0', cursor: 'pointer' }}>@战略分析师 调整方向</div>
                <div style={{ background: '#1E1F2E', border: '1px solid #2D3047', padding: '6px 12px', borderRadius: '20px', fontSize: 12, color: '#A0AEC0', cursor: 'pointer' }}>@内容创作师 修改语气</div>
                <div style={{ background: '#1E1F2E', border: '1px solid #2D3047', padding: '6px 12px', borderRadius: '20px', fontSize: 12, color: '#A0AEC0', cursor: 'pointer' }}>暂停当前任务</div>
                <div style={{ background: '#1E1F2E', border: '1px solid #2D3047', padding: '6px 12px', borderRadius: '20px', fontSize: 12, color: '#A0AEC0', cursor: 'pointer' }}>📎 上传参考资料</div>
              </div>
            </div>
          </>
        ) : (
          renderProjectChat()
        )}
      </div>

      {/* Right Panel: Status & Analytics */}
      <div style={{ width: '320px', borderLeft: '1px solid #2A2B3C', display: 'flex', flexDirection: 'column', background: '#1A1B26' }}>
        <div style={{ padding: '24px' }}>
          
          {/* Workflow Status */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ fontSize: 12, color: '#A0AEC0', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>⚙️</span> 当前工作流执行状态
            </div>
            
            <div style={{ position: 'relative', paddingLeft: '16px' }}>
              {/* Vertical Line */}
              <div style={{ position: 'absolute', left: '27px', top: '24px', bottom: '24px', width: '2px', background: '#2D3047' }}></div>
              
              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', position: 'relative' }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#00B894', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: 'white', zIndex: 1, marginTop: 4 }}>✓</div>
                <div>
                  <div style={{ fontSize: 14, color: '#E2E8F0', fontWeight: 500 }}>CEO 下达指令</div>
                  <div style={{ fontSize: 12, color: '#718096', marginTop: 4 }}>14:30 完成</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', position: 'relative' }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#6C5CE7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: 'white', zIndex: 1, marginTop: 4 }}>1</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, color: '#A29BFE', fontWeight: 500 }}>战略分析师 → 趋势扫描</div>
                  <div style={{ fontSize: 12, color: '#E17055', marginTop: 4, marginBottom: 8 }}>进行中... 65%</div>
                  <div style={{ height: 4, background: '#2D3047', borderRadius: 2 }}><div style={{ width: '65%', height: '100%', background: '#E17055', borderRadius: 2 }}></div></div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', position: 'relative' }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#4A5568', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: 'white', zIndex: 1, marginTop: 4 }}>2</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, color: '#74B9FF', fontWeight: 500 }}>研究助理 → 案例搜集</div>
                  <div style={{ fontSize: 12, color: '#E17055', marginTop: 4, marginBottom: 8 }}>进行中... 40%</div>
                  <div style={{ height: 4, background: '#2D3047', borderRadius: 2 }}><div style={{ width: '40%', height: '100%', background: '#E17055', borderRadius: 2 }}></div></div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', position: 'relative', opacity: 0.5 }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#2D3047', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#A0AEC0', zIndex: 1, marginTop: 4 }}>3</div>
                <div>
                  <div style={{ fontSize: 14, color: '#A0AEC0', fontWeight: 500 }}>内容创作师 → 撰写文章</div>
                  <div style={{ fontSize: 12, color: '#718096', marginTop: 4 }}>等待前置任务</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', position: 'relative', opacity: 0.5 }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#2D3047', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#A0AEC0', zIndex: 1, marginTop: 4 }}>4</div>
                <div>
                  <div style={{ fontSize: 14, color: '#A0AEC0', fontWeight: 500 }}>设计排版师 → 制作配图</div>
                  <div style={{ fontSize: 12, color: '#718096', marginTop: 4 }}>等待中</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', position: 'relative', opacity: 0.5 }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#2D3047', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#A0AEC0', zIndex: 1, marginTop: 4 }}>5</div>
                <div>
                  <div style={{ fontSize: 14, color: '#A0AEC0', fontWeight: 500 }}>社媒运营官 → 多平台分发</div>
                  <div style={{ fontSize: 12, color: '#718096', marginTop: 4 }}>等待中</div>
                </div>
              </div>

            </div>
          </div>

          {/* Knowledge Base */}
          <div>
            <div style={{ fontSize: 12, color: '#A0AEC0', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>🧠</span> 知识库调用
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: 13, color: '#CBD5E0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#718096' }}>📄</span> 品牌风格指南 v2.1
              </div>
              <div style={{ fontSize: 13, color: '#CBD5E0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#718096' }}>📁</span> 历史爆款文章库 (47篇)
              </div>
              <div style={{ fontSize: 13, color: '#CBD5E0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#718096' }}>📊</span> 客户画像数据
              </div>
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        .hover-bg-2A2B3C:hover {
          background: #2A2B3C !important;
        }
      `}</style>
    </div>
  );
}