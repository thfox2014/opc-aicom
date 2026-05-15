"use client";

import { useState, useRef, useEffect } from "react";

interface AIManagerChatPageProps {
  showToast: (message: string, type?: string) => void;
}

interface Message {
  id: string;
  role: "user" | "bit" | "littleO" | "system" | "opc";
  content: string | React.ReactNode;
  timestamp: string;
  options?: string[];
}

interface Demand {
  projectType: string;
  title: string;
  deliverables: string;
  totalAmount: number;
  phases: { name: string; percent: number; amount: number }[];
  rawPrdText?: string; // 新增字段：用于存储完整的 markdown 文本
}

export default function AIManagerChatPage({ showToast }: AIManagerChatPageProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg-init",
      role: "bit",
      content: "Hi！我是您的AI服务管家「比特」。请简单描述项目需求（如：海报/短视频/软件开发/短剧等），我会帮您生成标准需求文档并智能定价，然后为您匹配OPC服务方。",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const logsEndRef = useRef<HTMLDivElement>(null);

  // Workflow states
  const [demand, setDemand] = useState<Demand | null>(null);
  const [matchedOpc, setMatchedOpc] = useState<{
    name: string;
    score: string;
    strengths: string;
    proposal: string;
  } | null>(null);
  const [isNegotiating, setIsNegotiating] = useState(false);
  const [contractReady, setContractReady] = useState(false);
  const [contractSigned, setContractSigned] = useState(false);
  const [fundInjected, setFundInjected] = useState(false);

  // Event Logs
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `> [${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  useEffect(() => {
    const fetchAgentStatus = async () => {
      
      try {
        const res = await fetch("http://localhost:5001/api/agent/bit/status");
        if (res.ok) {
          const data = await res.json();
          addLog(`✅ 平台已就绪。比特管家已连接大模型: ${data.model} (状态: ${data.status})`);
        } else {
          addLog(`⚠️ 平台已就绪，但获取大模型状态失败。`);
        }
      } catch (err) {
        addLog(`❌ 后端服务未启动或连接失败，当前运行在脱机模拟模式。`);
      }
    };
    fetchAgentStatus();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, demand, matchedOpc, isNegotiating, contractReady]);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // Agent Config Modal
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [agentConfig, setAgentConfig] = useState<{
    name: string,
    role: string,
    model: string,
    system_prompt: string,
    skills?: string,
    mcp?: string,
    provider?: string,
    api_base?: string,
    api_key_masked?: string,
    agent_key?: string
  } | null>(null);
  const [isSavingConfig, setIsSavingConfig] = useState(false);

  // Skillhub Modal
  const [showSkillhubModal, setShowSkillhubModal] = useState(false);
  const [hubSkills, setHubSkills] = useState<{id: string, name: string, category: string, description: string}[]>([]);
  const [mySkills, setMySkills] = useState<{id: number, name: string, category: string, description: string}[]>([]);

  useEffect(() => {
    if (showSkillhubModal) {
      // Fetch hub skills
      fetch("http://localhost:5001/api/agent/bit/skills/hub")
        .then(res => res.json())
        .then(data => setHubSkills(data))
        .catch(err => console.error("Failed to fetch hub skills", err));
        
      // Fetch my skills
      fetch("http://localhost:5001/api/agent/bit/skills/my")
        .then(res => res.json())
        .then(data => setMySkills(data))
        .catch(err => console.error("Failed to fetch my skills", err));
    }
  }, [showSkillhubModal]);

  const handleAddSkillToMy = async (skill: {id: string, name: string, category: string, description: string}) => {
    try {
      const res = await fetch("http://localhost:5001/api/agent/bit/skills/my", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(skill)
      });
      const data = await res.json();
      if (data.status === "success") {
        if (!mySkills.find(s => s.name === skill.name)) {
           setMySkills([...mySkills, { id: data.data.id, name: skill.name, category: skill.category, description: skill.description }]);
        }
        // update agentConfig.skills string as well for display
        const newSkillsStr = agentConfig?.skills ? agentConfig.skills + ", " + skill.name : skill.name;
        if(agentConfig) {
           setAgentConfig({...agentConfig, skills: newSkillsStr});
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemoveMySkill = async (id: number, name: string) => {
    try {
      await fetch(`http://localhost:5001/api/agent/bit/skills/my/${id}`, {
        method: "DELETE"
      });
      setMySkills(mySkills.filter(s => s.id !== id));
      
      if(agentConfig && agentConfig.skills) {
        const skillsArr = agentConfig.skills.split(',').map(s => s.trim()).filter(s => s !== name);
        setAgentConfig({...agentConfig, skills: skillsArr.join(', ')});
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (showConfigModal) {
      fetch("http://localhost:5001/api/agent/bit/config?agent=light-agent")
        .then(res => res.json())
        .then(data => {
          if (!data.error) setAgentConfig(data);
        })
        .catch(err => console.error("Failed to fetch agent config", err));
    }
  }, [showConfigModal]);

  const handleSaveConfig = async () => {
    if (!agentConfig) return;
    setIsSavingConfig(true);
    try {
      const res = await fetch("http://localhost:5001/api/agent/bit/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...agentConfig,
          agent_key: agentConfig.agent_key || "light-agent"
        })
      });
      if (res.ok) {
        showToast("light-agent 配置保存成功", "success");
        setShowConfigModal(false);
      } else {
        showToast("light-agent 配置保存失败", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("light-agent 配置保存失败", "error");
    } finally {
      setIsSavingConfig(false);
    }
  };

  const addMessage = (role: Message["role"], content: string | React.ReactNode, options?: string[]) => {
    setMessages(prev => [...prev, {
      id: Date.now().toString() + Math.random(),
      role,
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      options
    }]);
  };

  const handleSend = async (eOrText?: React.FormEvent | string) => {
    if (eOrText && typeof eOrText !== 'string' && 'preventDefault' in eOrText) {
      eOrText.preventDefault();
    }
    const userText = typeof eOrText === 'string' ? eOrText : input.trim();
    if (!userText) return;

    console.log( "user:",userText)
    if (typeof eOrText !== 'string') setInput("");
    
    addMessage("user", userText);
    setIsTyping(true);

    if (isNegotiating && !contractReady) {
      // In negotiation phase, OPC replies
      addLog(`甲方发送了协商消息: "${userText}"`);
      setTimeout(() => {
        setIsTyping(false);
        addMessage("opc", `收到您的补充要求！我们会按照您的要求（${userText}）来执行，费用和周期保持不变。我们可以进入合同拟定阶段了吗？`);
        addLog(`乙方(OPC)已回复协商，同意补充条款。`);
      }, 1500);
      return;
    }

    addLog(`🔍 正在调用底层大模型进行分析: "${userText.substring(0,20)}..."`);
    
    try {
      const response = await fetch("http://localhost:5001/api/agent/bit/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: "client_user_01",
          message: userText
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch response from OpenClaw Agent");
      }

      const data = await response.json();
      setIsTyping(false);
      
      // 注意：确保即使没有 options 也传递 undefined 以防被当做事件对象
      console.log( "bit:",data)
      addMessage("bit", data.reply, data.options || undefined);
      
      if (data.extracted_prd) {
        const totalAmount = data.extracted_prd.budget || 176;
        const generatedDemand: Demand = {
          title: data.extracted_prd.title || "AI 提取的项目需求单",
          projectType: "智能生成项目",
          deliverables: `根据需求产出: 完整内容 (周期: ${data.extracted_prd.timeline || '待定'})`,
          totalAmount: totalAmount,
          rawPrdText: data.extracted_prd.raw_text,
          phases: [
            { name: "初稿设计与评审", percent: 40, amount: totalAmount * 0.4 }, 
            { name: "终稿验收交付", percent: 60, amount: totalAmount * 0.6 }
          ]
        };
        setDemand(generatedDemand);
        addLog(`✨ OpenClaw 智能体已生成结构化需求单: ${generatedDemand.title}`);
        
        // 自动发布到任务中心
        try {
          await fetch("http://localhost:5001/api/task/create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: generatedDemand.title,
              desc: generatedDemand.deliverables,
              budget: `¥${generatedDemand.totalAmount}`,
              type: generatedDemand.projectType,
              level: "中级",
              urgent: false,
              deadline_str: data.extracted_prd.timeline || "待定"
            })
          });
          addLog(`✅ 需求单已自动发布到公共任务中心大厅`);
          showToast("需求单已生成并发布至任务中心", "success");
        } catch (err) {
          console.error("发布任务中心失败", err);
          showToast("需求单生成成功，但发布任务中心失败", "warning");
        }
      } else {
        addLog(`💬 OpenClaw 比特正在进行需求追问`);
      }
      
    } catch (error) {
      console.error(error);
      setIsTyping(false);
      addMessage("system", "❌ 连接到后端 OpenClaw 智能体失败，请确保 python app.py 已启动。");
    }
  };

  const publishDemand = () => {
    addMessage("user", "需求已发布，请开始匹配服务方。");
    setIsTyping(true);
    addLog("📢 开始呼叫OPC多智能体匹配引擎。");

    setTimeout(() => {
      addMessage("system", "🔄 正在呼叫 OPC 单位 AI 助手「小O」...");
      addLog("🤖 小O开始分析需求, 筛选库中最匹配OPC服务方...");
      
      setTimeout(() => {
        const opcData = {
          name: "智绘工坊 (OPC·设计联盟)",
          score: "4.98",
          strengths: "5个相关案例，SEO图文+视频经验",
          proposal: `小O分析：该项目属于 ${demand?.projectType} 领域，我们可提供完整交付，报价与AI定价契合度98%。`
        };
        setMatchedOpc(opcData);
        setIsTyping(false);
        addMessage("littleO", `收到需求！我是 OPC 助手「小O」。已匹配到最佳服务方【${opcData.name}】。${opcData.proposal}`);
        addMessage("bit", `甲方您好，小O已给出匹配结果。我们可以进入甲乙方直接沟通阶段，或者如果您没有补充要求，可以直接确认拟定合同条款。`);
        addLog(`✅ 小O匹配结果: ${opcData.name} 已推送。`);
        showToast("匹配到 OPC 服务方", "success");
      }, 2000);
    }, 1000);
  };

  const enterNegotiation = () => {
    setIsNegotiating(true);
    addMessage("system", "🤝 已进入甲乙方直接沟通与收敛阶段");
    addLog("💬 双方进入直接沟通阶段，比特管家与小O已收敛争议点，提供协商面板。");
  };

  const agreeToContract = () => {
    addMessage("user", "同意提案条款，请拟定最终合同。");
    setIsTyping(true);
    addLog("📝 甲方已同意协议框架，等待生成契约...");
    
    setTimeout(() => {
      setContractReady(true);
      setIsTyping(false);
      addMessage("system", "📑 契约草案已生成，等待双方签署。");
      addMessage("bit", "智能合约条款已准备完毕，请在右侧面板完成签署并注入第一阶段资金启动订单。");
      addLog(`📑 契约草案已生成，${matchedOpc?.name} 与 甲方均可审阅，签署后生效`);
    }, 1500);
  };

  const signContract = () => {
    setContractSigned(true);
    addMessage("system", "✍️ 甲方已完成数字签名，合同生效。");
    addLog(`✍️ 甲方数字签名确认，合同生效。需注入第一阶段资金 (¥${demand?.phases[0].amount}) 启动项目。`);
    showToast("合同签署成功", "success");
  };

  const injectFund = () => {
    setFundInjected(true);
    addMessage("system", `💰 第一阶段资金 ¥${demand?.phases[0].amount} 已托管至平台智能合约，订单正式启动！`);
    addLog(`💰 第一阶段资金 ¥${demand?.phases[0].amount} 已托管至平台智能合约，订单正式启动！AI协作进度开启。`);
    showToast("资金注入成功，项目已启动", "success");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      handleSend();
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 60px)", paddingBottom: 20, overflow: "hidden" }}>
      <div className="main-header" style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ background: "linear-gradient(135deg, #0F4C5F, #2B7A62)", WebkitBackgroundClip: "text", color: "transparent", fontWeight: 800 }}>
            <i className="fas fa-robot" style={{ fontSize: 24, marginRight: 8, color: "#1F6E5C" }}></i>
            灵玑智合 · OPC-AI协作平台
          </h2>
          <p style={{ marginTop: 8, color: "#446D7C", fontSize: 13, fontWeight: 500 }}>B2B多智能体 | 需求 → AI管家撮合 → 契约签约 → 资金启动</p>
        </div>
        <div 
          onClick={() => setShowConfigModal(true)}
          style={{ background: "#EFF6FF", padding: "8px 16px", borderRadius: 40, fontSize: 13, fontWeight: 500, color: "#1E4A7A", border: "1px solid #D6E4F0", cursor: "pointer", transition: "all 0.2s" }}
          onMouseEnter={(e) => e.currentTarget.style.background = "#E0F2FE"}
          onMouseLeave={(e) => e.currentTarget.style.background = "#EFF6FF"}
          title="查看 light-agent 模型配置"
        >
          <i className="fas fa-microchip" style={{ marginRight: 6 }}></i> light-agent 模型配置
        </div>
      </div>

      <div style={{ display: "flex", gap: 24, flex: 1, overflow: "hidden" }}>
        {/* 左侧：多智能体聊天与沟通区 */}
        <div style={{ flex: 1.4, minWidth: 320, display: "flex", flexDirection: "column", background: "#FFFFFF", borderRadius: 24, border: "1px solid #E2EDF2", boxShadow: "0 8px 20px rgba(0,0,0,0.02)", overflow: "hidden", position: "relative", height: "100%" }}>
          
          <div style={{ padding: "16px 24px", borderBottom: "1px solid #EEF2F6", background: "#F8FAFC", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ fontSize: 16, fontWeight: 600, color: "#1E2A44", margin: 0 }}>
              <i className="fas fa-comment-dots" style={{ marginRight: 8 }}></i> 
              {isNegotiating ? "② 甲乙方收敛沟通区" : "① 与AI管家「比特」沟通"}
            </h2>
            <span style={{ background: isNegotiating ? "#FFF1F2" : "#EAF4EE", color: isNegotiating ? "#BE123C" : "#166534", padding: "4px 12px", borderRadius: 30, fontSize: 12, fontWeight: 500 }}>
              {isNegotiating ? "🔁 双方沟通中 · 在线协约" : "智能需求转译"}
            </span>
          </div>
          
          <div style={{ flex: 1, padding: 24, overflowY: "auto", display: "flex", flexDirection: "column", gap: 20 }}>
            {messages.map((msg) => {
             
              return (
              <div key={msg.id} style={{ 
                display: "flex", gap: 12, alignItems: "flex-start",
                flexDirection: msg.role === "user" ? "row-reverse" : "row",
                justifyContent: msg.role === "system" ? "center" : "flex-start"
              }}>
                {msg.role !== "system" && (
                  <div style={{
                    width: 38, height: 38, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0,
                    background: msg.role === "user" ? "linear-gradient(135deg, #6C5CE7, #A29BFE)" : 
                                msg.role === "bit" ? "linear-gradient(135deg, #1F6E5C, #2B7A62)" : 
                                msg.role === "opc" ? "linear-gradient(135deg, #E67E22, #D35400)" :
                                "linear-gradient(135deg, #E67E22, #F39C12)",
                    color: "white", boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                  }}>
                    {msg.role === "user" ? "甲" : msg.role === "bit" ? "比特" : msg.role === "opc" ? "乙" : "小O"}
                  </div>
                )}
                
                {msg.role === "system" ? (
                  <div style={{ background: "#F1F5F9", padding: "6px 16px", borderRadius: 20, fontSize: 12, color: "#64748B", display: "inline-block" }}>
                    {msg.content}
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: msg.role === "user" ? "flex-end" : "flex-start", maxWidth: "80%" }}>
                    <div style={{ fontSize: 12, color: "#64748B", marginBottom: 4, padding: "0 4px", fontWeight: 500 }}>
                      {msg.role === "user" ? "您 (甲方)" : msg.role === "bit" ? "🤖 比特管家" : msg.role === "opc" ? "🧑‍💻 乙方 (OPC)" : "🤖 OPC助手小O"}
                    </div>
                    <div style={{
                      padding: "14px 18px",
                      borderRadius: msg.role === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
                      background: msg.role === "user" ? "#6C5CE7" : msg.role === "bit" ? "#F0F9FF" : msg.role === "opc" ? "#FFF6E5" : "#FFF8E1",
                      color: msg.role === "user" ? "#FFFFFF" : "#1E2A44",
                      border: msg.role === "user" ? "none" : msg.role === "bit" ? "1px solid #D6E4F0" : msg.role === "opc" ? "1px solid #FDE0B2" : "1px solid #FDE0B2",
                      borderLeft: msg.role === "bit" ? "4px solid #2B7A62" : msg.role === "opc" ? "4px solid #E67E22" : "none",
                      fontSize: 14, lineHeight: 1.6
                    }}>
                      {typeof msg.content === 'string' ? (
                        <div style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{msg.content}</div>
                      ) : msg.content}
                    </div>
                    
                    {/* Render Options below the bubble */}
                    {msg.options && msg.options.length > 0 && (
                      <div className="flex flex-col gap-2 mt-3 ml-2 w-full max-w-full">
                        {msg.options.map((opt, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSend(opt)}
                            disabled={isTyping || messages[messages.length - 1].id !== msg.id}
                            className={`text-left px-4 py-2.5 text-sm rounded-lg transition-all shadow-sm w-full whitespace-normal break-words ${
                              (isTyping || messages[messages.length - 1].id !== msg.id)
                                ? "bg-slate-50 border border-slate-200 text-slate-400 cursor-not-allowed"
                                : "bg-white border border-[#1F6E5C]/30 text-[#1F6E5C] hover:bg-[#1F6E5C]/5 hover:border-[#1F6E5C] hover:shadow-md font-medium cursor-pointer"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                      <span style={{ fontSize: 11, color: "#94A3B8", marginTop: 6, display: "block" }}>{msg.timestamp}</span>
                    </div>
                  )}
                </div>
              );
            })}
            
            {isTyping && (
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#E2E8F0", display: "flex", alignItems: "center", justifyContent: "center" }}>🤖</div>
                <div style={{ padding: "14px 20px", borderRadius: "4px 16px 16px 16px", background: "#F8FAFC", border: "1px solid #E2E8F0", display: "flex", gap: 6, alignItems: "center" }}>
                  <div className="typing-dot" style={{ width: 6, height: 6, background: "#94A3B8", borderRadius: "50%", animation: "typing 1.4s infinite ease-in-out both" }}></div>
                  <div className="typing-dot" style={{ width: 6, height: 6, background: "#94A3B8", borderRadius: "50%", animation: "typing 1.4s infinite ease-in-out both", animationDelay: "0.2s" }}></div>
                  <div className="typing-dot" style={{ width: 6, height: 6, background: "#94A3B8", borderRadius: "50%", animation: "typing 1.4s infinite ease-in-out both", animationDelay: "0.4s" }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div style={{ padding: "16px 24px", background: "#FFFFFF", borderTop: "1px solid #E9EEF4", display: "flex", flexDirection: "column", gap: 12 }}>
            {isNegotiating && !contractReady && (
              <div style={{ fontSize: 12, color: "#D35400", fontWeight: 500 }}>
                <i className="fas fa-info-circle"></i> 您可以补充条款或协商要求，乙方(OPC)将实时响应。
              </div>
            )}
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={isNegotiating ? "输入补充条款或协商内容..." : "例如：我需要一套科技感小红书海报，3张..."}
                disabled={contractReady}
                style={{ flex: 1, padding: "14px 20px", borderRadius: 24, border: "1px solid #C9DFE9", fontSize: 14, outline: "none", background: contractReady ? "#F1F5F9" : "#FFFFFF", fontFamily: "'Inter', sans-serif" }}
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isTyping || contractReady}
                style={{ 
                  width: 48, height: 48, borderRadius: "50%", background: input.trim() && !isTyping ? "#1F6E5C" : "#E2E8F0", 
                  color: "white", border: "none", cursor: input.trim() && !isTyping ? "pointer" : "not-allowed",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, transition: "0.2s"
                }}
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>

      {/* Right Side: Context & Contract Dashboard */}
      <div className="w-96 border-l border-slate-200 bg-slate-50 flex flex-col overflow-y-auto">
          
          {/* 阶段1 & 2：OPC 智能匹配区 */}
          <div className="card" style={{ background: "white", borderRadius: 24, border: "1px solid #E2EDF2", boxShadow: "0 4px 12px rgba(0,0,0,0.02)", overflow: "hidden" }}>
            <div className="card-header" style={{ padding: "16px 20px", borderBottom: "1px solid #EEF2F6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, margin: 0 }}>
                <i className="fas fa-users-viewfinder" style={{ color: "#2B7A62" }}></i> OPC 匹配源
              </h3>
              <i className="fas fa-bolt" style={{ color: "#F59E0B" }}></i>
            </div>
            <div className="card-body" style={{ padding: "20px" }}>
              {!matchedOpc ? (
                <div style={{ background: "#EFF6FA", borderRadius: 16, padding: 16, fontSize: 13, color: "#446D7C" }}>
                  <i className="fas fa-info-circle"></i> 等待甲方生成需求单后，小O将自动匹配最佳OPC服务方，并推送收敛信息。
                </div>
              ) : (
                <div style={{ animation: "fadeIn 0.5s" }}>
                  <div style={{ background: "#EAF9F0", padding: 16, borderRadius: 16, fontSize: 13, color: "#166534", border: "1px solid #A7F3D0" }}>
                    <div style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
                      <i className="fas fa-check-circle" style={{ color: "#2B7A62", fontSize: 16 }}></i> 
                      <strong style={{ fontSize: 15 }}>小O匹配推荐: {matchedOpc.name}</strong>
                    </div>
                    <div style={{ marginBottom: 8 }}>
                      <span style={{ background: "#DCFCE7", padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 600, marginRight: 8 }}>信誉分 {matchedOpc.score}</span>
                      <span style={{ color: "#065F46" }}>{matchedOpc.strengths}</span>
                    </div>
                    <div style={{ marginBottom: 8 }}>
                      <span style={{ fontWeight: 600 }}>📝 提案摘要:</span> {matchedOpc.proposal}
                    </div>
                    <div>
                      <span style={{ fontWeight: 600 }}>💵 参考报价:</span> ¥{demand?.totalAmount}
                    </div>
                    
                    {!isNegotiating && !contractReady && (
                      <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
                        <button onClick={enterNegotiation} style={{ flex: 1, background: "white", color: "#166534", border: "1px solid #A7F3D0", padding: "10px", borderRadius: 40, fontWeight: 600, cursor: "pointer", transition: "0.2s" }}>
                          💬 进入沟通阶段
                        </button>
                        <button onClick={agreeToContract} style={{ flex: 1, background: "#1F6E5C", color: "white", border: "none", padding: "10px", borderRadius: 40, fontWeight: 600, cursor: "pointer", transition: "0.2s" }}>
                          👍 同意并拟定合同
                        </button>
                      </div>
                    )}
                    {isNegotiating && !contractReady && (
                      <div style={{ marginTop: 16 }}>
                        <button onClick={agreeToContract} style={{ width: "100%", background: "#1F6E5C", color: "white", border: "none", padding: "10px", borderRadius: 40, fontWeight: 600, cursor: "pointer", transition: "0.2s" }}>
                          ✅ 协商完毕，同意拟合同
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 需求单预览 - 移动到右侧中部，采用折叠或紧凑设计 */}
          {demand && !contractReady && (
            <div className="card" style={{ background: "#F8FAFC", borderRadius: 24, border: "1px solid #E2E8F0", padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <strong style={{ fontSize: 14, color: "#0F172A", display: "flex", alignItems: "center", gap: 8 }}>
                  <i className="fas fa-file-alt" style={{ color: "#3B82F6" }}></i> 标准化需求单 (AI版)
                </strong>
                <span style={{ background: "#DBEAFE", color: "#1D4ED8", padding: "2px 8px", borderRadius: 20, fontSize: 11 }}>v1.0</span>
              </div>
              <div style={{ fontSize: 13, color: "#334155", display: "flex", flexDirection: "column", gap: 8 }}>
                {demand.rawPrdText ? (
                  <div style={{ background: "white", padding: 16, borderRadius: 8, border: "1px solid #E2E8F0", maxHeight: "300px", overflowY: "auto", fontSize: 12, lineHeight: 1.6 }}>
                    <div dangerouslySetInnerHTML={{ __html: demand.rawPrdText.replace(/\n/g, '<br/>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>') }} />
                  </div>
                ) : (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><span>项目类型:</span><strong>{demand.projectType}</strong></div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><span>标题:</span><strong>{demand.title}</strong></div>
                    <div style={{ background: "white", padding: 8, borderRadius: 8, border: "1px solid #E2E8F0" }}>
                      <div style={{ fontSize: 12, color: "#64748B", marginBottom: 4 }}>核心交付物与周期:</div>
                      {demand.deliverables}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 600, marginTop: 4 }}>
                      <span>AI定价:</span><span style={{ color: "#3B82F6" }}>{demand.totalAmount} 积分</span>
                    </div>
                  </>
                )}
                {!matchedOpc && (
                  <button onClick={publishDemand} style={{ width: "100%", marginTop: 8, background: "#3B82F6", color: "white", padding: "10px", borderRadius: 40, border: "none", fontWeight: 600, cursor: "pointer" }}>
                    🚀 需求已发布，点击推送至 OPC 智能匹配
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 阶段3：电子契约与资金托管 */}
          {contractReady && (
            <div className="card" style={{ background: "white", borderRadius: 24, border: "1px solid #CFDFE9", boxShadow: "0 4px 12px rgba(0,0,0,0.02)", animation: "fadeIn 0.5s" }}>
              <div className="card-header" style={{ padding: "16px 20px", background: "#EFF6FF", borderBottom: "1px solid #CFDFE9", borderTopLeftRadius: 24, borderTopRightRadius: 24 }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, color: "#0B2B5E", margin: 0 }}>
                  <i className="fas fa-file-signature"></i> 契约签署 & 资金托管
                </h3>
              </div>
              <div className="card-body" style={{ padding: "20px" }}>
                <div style={{ background: "#F2F6FC", borderRadius: 16, padding: 16, marginBottom: 16, border: "1px solid #E2E8F0" }}>
                  <strong style={{ display: "block", marginBottom: 12, color: "#1E2A44" }}><i className="fas fa-scroll"></i> 电子契约草案 (链上存证)</strong>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "#64748B" }}>项目:</span>
                    <strong style={{ color: "#0F172A" }}>{demand?.title}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "#64748B" }}>服务方:</span>
                    <strong style={{ color: "#0F172A" }}>{matchedOpc?.name}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "#64748B" }}>总金额:</span>
                    <strong style={{ color: "#E67E22" }}>¥{demand?.totalAmount}</strong>
                  </div>
                  <div style={{ fontSize: 12, marginTop: 12 }}>
                    <span style={{ color: "#64748B", display: "block", marginBottom: 4 }}>分阶段划拨:</span>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {demand?.phases.map((ph, i) => (
                        <span key={i} style={{ background: "white", padding: "4px 8px", borderRadius: 20, border: "1px solid #CBD5E1", color: "#334155" }}>
                          {ph.name}: ¥{ph.amount}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: "#64748B", marginTop: 12, paddingTop: 12, borderTop: "1px dashed #CBD5E1" }}>
                    📌 条款: 验收标准以需求单和后续补充文档为准；分阶段验收通过后自动解付；违约金遵循平台规则。
                  </div>
                </div>

                <div style={{ display: "flex", gap: 12 }}>
                  <button 
                    onClick={signContract} 
                    disabled={contractSigned}
                    style={{ flex: 1, background: contractSigned ? "#94A3B8" : "#2F5D7A", color: "white", border: "none", padding: "12px", borderRadius: 40, fontWeight: 600, cursor: contractSigned ? "not-allowed" : "pointer" }}
                  >
                    {contractSigned ? "✅ 已签署" : "✍️ 甲方签署生效"}
                  </button>
                  <button 
                    onClick={injectFund} 
                    disabled={!contractSigned || fundInjected}
                    style={{ flex: 1, background: fundInjected ? "#94A3B8" : !contractSigned ? "#CBD5E1" : "#1F6E5C", color: !contractSigned ? "#64748B" : "white", border: "none", padding: "12px", borderRadius: 40, fontWeight: 600, cursor: (!contractSigned || fundInjected) ? "not-allowed" : "pointer" }}
                  >
                    {fundInjected ? "🚀 已启动" : "💰 注入首期资金"}
                  </button>
                </div>
                
                <div style={{ textAlign: "center", marginTop: 16 }}>
                  <span style={{ display: "inline-block", background: fundInjected ? "#DCFCE7" : contractSigned ? "#FEF3C7" : "#F1F5F9", color: fundInjected ? "#166534" : contractSigned ? "#B45309" : "#64748B", padding: "4px 16px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                    {fundInjected ? "✅ 启动阶段1 · 资金冻结完成" : contractSigned ? "✅ 甲方已签署 · 等待注入首期资金" : "未签署"}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* 系统日志流 */}
          <div className="card" style={{ background: "white", borderRadius: 24, border: "1px solid #E2EDF2", boxShadow: "0 4px 12px rgba(0,0,0,0.02)", display: "flex", flexDirection: "column", flex: contractReady ? 1 : "none", minHeight: 200 }}>
            <div className="card-header" style={{ padding: "16px 20px", borderBottom: "1px solid #EEF2F6" }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, margin: 0, color: "#1E2A44" }}>
                <i className="fas fa-stream" style={{ color: "#64748B" }}></i> AI协作事件流
              </h3>
            </div>
            <div className="card-body" style={{ padding: 16, flex: 1, background: "#102B3A", borderBottomLeftRadius: 24, borderBottomRightRadius: 24, overflowY: "auto", fontFamily: "monospace", fontSize: 12, color: "#B0E0FF", display: "flex", flexDirection: "column", gap: 8 }}>
              {logs.map((log, i) => (
                <div key={i}>{log}</div>
              ))}
              <div ref={logsEndRef} />
            </div>
          </div>

        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes typing {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50% { transform: translateY(-4px); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        input::placeholder { color: #94A3B8; }
      `}} />

      {/* Agent Config Modal */}
      {showConfigModal && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(15, 23, 42, 0.6)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#FFFFFF", borderRadius: 16, width: 600, maxWidth: "90%", boxShadow: "0 20px 40px rgba(0,0,0,0.2)", overflow: "hidden" }}>
            <div style={{ padding: "16px 24px", borderBottom: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#F8FAFC" }}>
              <h3 style={{ margin: 0, fontSize: 18, color: "#0F172A", display: "flex", alignItems: "center", gap: 8 }}>
                <i className="fas fa-robot text-teal-600"></i> light-agent 当前配置
              </h3>
              <button onClick={() => setShowConfigModal(false)} style={{ background: "none", border: "none", fontSize: 20, color: "#64748B", cursor: "pointer" }}>&times;</button>
            </div>
            
            <div style={{ padding: 24, maxHeight: "70vh", overflowY: "auto" }}>
              {agentConfig ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#64748B", marginBottom: 4 }}>AGENT NAME</div>
                    <div style={{ fontSize: 14, color: "#0F172A", background: "#F1F5F9", padding: "8px 12px", borderRadius: 8 }}>{agentConfig.name} ({agentConfig.role})</div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#64748B", marginBottom: 4 }}>PROVIDER</div>
                      <div style={{ fontSize: 14, color: "#0F172A", background: "#F1F5F9", padding: "8px 12px", borderRadius: 8 }}>{agentConfig.provider || "-"}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#64748B", marginBottom: 4 }}>API KEY</div>
                      <div style={{ fontSize: 14, color: "#0F172A", background: "#F1F5F9", padding: "8px 12px", borderRadius: 8, fontFamily: "monospace" }}>{agentConfig.api_key_masked || "-"}</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#64748B", marginBottom: 4 }}>BASE URL</div>
                    <div style={{ fontSize: 13, color: "#0F172A", background: "#F1F5F9", padding: "8px 12px", borderRadius: 8, fontFamily: "monospace", wordBreak: "break-all" }}>{agentConfig.api_base || "-"}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#64748B", marginBottom: 4 }}>LLM ENGINE (MODEL)</div>
                    <input 
                      type="text" 
                      value={agentConfig.model}
                      onChange={(e) => setAgentConfig({...agentConfig, model: e.target.value})}
                      style={{ width: "100%", fontSize: 14, color: "#0F172A", background: "#FFFFFF", padding: "8px 12px", borderRadius: 8, fontFamily: "monospace", border: "1px solid #E2E8F0" }} 
                    />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#64748B", marginBottom: 4 }}>SYSTEM PROMPT</div>
                    <textarea 
                      value={agentConfig.system_prompt}
                      onChange={(e) => setAgentConfig({...agentConfig, system_prompt: e.target.value})}
                      rows={6}
                      style={{ width: "100%", fontSize: 13, color: "#334155", background: "#FFFFFF", padding: 16, borderRadius: 8, whiteSpace: "pre-wrap", wordWrap: "break-word", border: "1px solid #E2E8F0", lineHeight: 1.6 }}
                    />
                  </div>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#64748B" }}>SKILLS</div>
                      <button 
                        onClick={() => setShowSkillhubModal(true)}
                        style={{ background: "none", border: "none", color: "#0D9488", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}
                      >
                        <i className="fas fa-external-link-alt"></i> 查看skillhub
                      </button>
                    </div>
                    <input 
                      type="text" 
                      value={agentConfig.skills || ''}
                      onChange={(e) => setAgentConfig({...agentConfig, skills: e.target.value})}
                      placeholder="e.g. 需求分析, PRD生成, 智能定价"
                      style={{ width: "100%", fontSize: 14, color: "#0F172A", background: "#FFFFFF", padding: "8px 12px", borderRadius: 8, border: "1px solid #E2E8F0" }} 
                    />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#64748B", marginBottom: 4 }}>MCP CONFIGURATION (JSON)</div>
                    <textarea 
                      value={agentConfig.mcp || ''}
                      onChange={(e) => setAgentConfig({...agentConfig, mcp: e.target.value})}
                      rows={3}
                      placeholder='e.g. {"enabled": true, "servers": ["pricing-engine"]}'
                      style={{ width: "100%", fontSize: 13, color: "#334155", background: "#FFFFFF", padding: 16, borderRadius: 8, fontFamily: "monospace", whiteSpace: "pre-wrap", wordWrap: "break-word", border: "1px solid #E2E8F0", lineHeight: 1.6 }}
                    />
                  </div>
                </div>
              ) : (
                <div style={{ padding: 40, textAlign: "center", color: "#94A3B8" }}>正在加载配置...</div>
              )}
            </div>
            {agentConfig && (
              <div style={{ padding: "16px 24px", borderTop: "1px solid #E2E8F0", background: "#F8FAFC", display: "flex", justifyContent: "flex-end", gap: 12 }}>
                <button 
                  onClick={() => setShowConfigModal(false)} 
                  style={{ background: "white", border: "1px solid #CBD5E1", color: "#475569", padding: "8px 16px", borderRadius: 6, fontWeight: 500, cursor: "pointer" }}
                >
                  取消
                </button>
                <button 
                  onClick={handleSaveConfig} 
                  disabled={isSavingConfig}
                  style={{ background: "#0D9488", border: "none", color: "white", padding: "8px 16px", borderRadius: 6, fontWeight: 500, cursor: isSavingConfig ? "not-allowed" : "pointer" }}
                >
                  {isSavingConfig ? "保存中..." : "保存配置"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Skillhub Modal */}
      {showSkillhubModal && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(15, 23, 42, 0.6)", zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#FFFFFF", borderRadius: 16, width: 800, maxWidth: "90%", height: "70vh", boxShadow: "0 20px 40px rgba(0,0,0,0.2)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 24px", borderBottom: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#F8FAFC" }}>
              <h3 style={{ margin: 0, fontSize: 18, color: "#0F172A", display: "flex", alignItems: "center", gap: 8 }}>
                <i className="fas fa-store text-teal-600"></i> 龙虾 Skill Hub
              </h3>
              <button onClick={() => setShowSkillhubModal(false)} style={{ background: "none", border: "none", fontSize: 20, color: "#64748B", cursor: "pointer" }}>&times;</button>
            </div>
            
            <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
              {/* Left Side: Hub Skills */}
              <div style={{ flex: 1, borderRight: "1px solid #E2E8F0", padding: 20, overflowY: "auto", background: "#F8FAFC" }}>
                <h4 style={{ margin: "0 0 16px 0", fontSize: 14, color: "#475569" }}>发现技能 (龙虾Hub)</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {hubSkills.map(skill => (
                    <div key={skill.id} style={{ background: "#FFFFFF", padding: 12, borderRadius: 8, border: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                          <strong style={{ fontSize: 14, color: "#0F172A" }}>{skill.name}</strong>
                          <span style={{ fontSize: 10, background: "#E0F2FE", color: "#0369A1", padding: "2px 6px", borderRadius: 10 }}>{skill.category}</span>
                        </div>
                        <div style={{ fontSize: 12, color: "#64748B" }}>{skill.description}</div>
                      </div>
                      <button 
                        onClick={() => handleAddSkillToMy(skill)}
                        disabled={mySkills.some(s => s.name === skill.name)}
                        style={{ background: mySkills.some(s => s.name === skill.name) ? "#E2E8F0" : "#0D9488", color: mySkills.some(s => s.name === skill.name) ? "#94A3B8" : "white", border: "none", padding: "6px 12px", borderRadius: 6, fontSize: 12, cursor: mySkills.some(s => s.name === skill.name) ? "not-allowed" : "pointer", whiteSpace: "nowrap" }}
                      >
                        {mySkills.some(s => s.name === skill.name) ? "已添加" : "加入右侧"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Right Side: My Skills */}
              <div style={{ flex: 1, padding: 20, overflowY: "auto", background: "#FFFFFF" }}>
                <h4 style={{ margin: "0 0 16px 0", fontSize: 14, color: "#475569" }}>My Skills (已挂载)</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {mySkills.length === 0 ? (
                    <div style={{ textAlign: "center", color: "#94A3B8", padding: 40, fontSize: 13 }}>暂无技能，请从左侧添加</div>
                  ) : (
                    mySkills.map(skill => (
                      <div key={skill.id} style={{ background: "#F1F5F9", padding: 12, borderRadius: 8, border: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                            <strong style={{ fontSize: 14, color: "#0F172A" }}>{skill.name}</strong>
                            <span style={{ fontSize: 10, background: "#FEF3C7", color: "#B45309", padding: "2px 6px", borderRadius: 10 }}>{skill.category}</span>
                          </div>
                          <div style={{ fontSize: 12, color: "#64748B" }}>{skill.description}</div>
                        </div>
                        <button 
                          onClick={() => handleRemoveMySkill(skill.id, skill.name)}
                          style={{ background: "none", border: "none", color: "#EF4444", fontSize: 12, cursor: "pointer", padding: "4px 8px" }}
                          title="移除"
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            
            <div style={{ padding: "16px 24px", borderTop: "1px solid #E2E8F0", background: "#F8FAFC", display: "flex", justifyContent: "flex-end" }}>
              <button 
                onClick={() => setShowSkillhubModal(false)} 
                style={{ background: "#0D9488", border: "none", color: "white", padding: "8px 24px", borderRadius: 6, fontWeight: 500, cursor: "pointer" }}
              >
                完成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
