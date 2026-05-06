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

const workflows = [
  { title: "发布行业洞察文章", icon: "📝", color: "#FDCB6E" },
  { title: "客户周报自动生成", icon: "📊", color: "#00B894" },
  { title: "竞品月度分析", icon: "🔍", color: "#6C5CE7" },
];

export default function OPCWorkbenchPage({ showToast, onBack }: OPCWorkbenchPageProps) {
  const [inputText, setInputText] = useState("");

  const handleSend = () => {
    if (!inputText.trim()) return;
    showToast("指令已下达，Agent 团队开始协作", "success");
    setInputText("");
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
          {/* CEO */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ fontSize: 11, color: '#A0AEC0', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>👤</span> CEO 指令台
            </div>
            <div style={{ background: 'linear-gradient(135deg, rgba(108,92,231,0.15), rgba(108,92,231,0.05))', border: '1px solid rgba(108,92,231,0.3)', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
              <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'linear-gradient(135deg, #6C5CE7, #FD79A8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🔥</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF', marginBottom: '4px' }}>你 (CEO)</div>
                <div style={{ fontSize: 12, color: '#A29BFE' }}>总指挥</div>
              </div>
            </div>
          </div>

          {/* AI Agents */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ fontSize: 11, color: '#A0AEC0', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>🤖</span> AI 虚拟团队
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {agents.map(agent => (
                <div key={agent.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '10px', cursor: 'pointer', transition: 'background 0.2s' }} className="hover-bg-2A2B3C">
                  <div style={{ width: 36, height: 36, borderRadius: '10px', background: agent.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                    {agent.id === 1 ? '📊' : agent.id === 2 ? '✍️' : agent.id === 3 ? '🎨' : agent.id === 4 ? '📱' : agent.id === 5 ? '🔍' : '📈'}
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

          {/* Workflows */}
          <div>
            <div style={{ fontSize: 11, color: '#A0AEC0', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>📋</span> 快捷工作流
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {workflows.map((wf, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', background: '#242636', borderRadius: '10px', border: '1px solid #2D3047', cursor: 'pointer' }}>
                  <div style={{ width: 4, height: 16, borderRadius: 2, background: wf.color }}></div>
                  <span style={{ fontSize: 14, flex: 1 }}>{wf.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Panel: Chat/Commands */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', background: '#13141F' }}>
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
              <span style={{ color: '#A29BFE' }}>@所有人</span> 本周需要发布一篇关于"AI Native 一人公司趋势"的深度文章。<br/><br/>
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

          {/* Analytics */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ fontSize: 12, color: '#A0AEC0', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>📊</span> 团队效能
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ background: '#1E1F2E', padding: '16px', borderRadius: '12px', border: '1px solid #2D3047', textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#74B9FF', marginBottom: 4 }}>6</div>
                <div style={{ fontSize: 11, color: '#718096' }}>活跃Agents</div>
              </div>
              <div style={{ background: '#1E1F2E', padding: '16px', borderRadius: '12px', border: '1px solid #2D3047', textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#00B894', marginBottom: 4 }}>98%</div>
                <div style={{ fontSize: 11, color: '#718096' }}>任务完成率</div>
              </div>
              <div style={{ background: '#1E1F2E', padding: '16px', borderRadius: '12px', border: '1px solid #2D3047', textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#FDCB6E', marginBottom: 4 }}>3</div>
                <div style={{ fontSize: 11, color: '#718096' }}>进行中任务</div>
              </div>
              <div style={{ background: '#1E1F2E', padding: '16px', borderRadius: '12px', border: '1px solid #2D3047', textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#FD79A8', marginBottom: 4 }}>12min</div>
                <div style={{ fontSize: 11, color: '#718096' }}>平均响应</div>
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