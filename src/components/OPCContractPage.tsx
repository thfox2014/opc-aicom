"use client";

import { useState } from "react";

interface OPCContractPageProps {
  showToast: (message: string, type?: string) => void;
}

interface Stage {
  id: number;
  name: string;
  amount: number;
  deliverable: string;
  acceptanceType: string;
  deadline: string;
}

export default function OPCContractPage({ showToast }: OPCContractPageProps) {
  const [stages, setStages] = useState<Stage[]>([
    { id: 1, name: "需求分析与原型设计", amount: 800, deliverable: "PRD文档+高保真原型", acceptanceType: "manual", deadline: "5个工作日" },
    { id: 2, name: "内容流水线开发与部署", amount: 2000, deliverable: "自动化工作流+API", acceptanceType: "oracle", deadline: "10天" },
    { id: 3, name: "验收与知识库交付", amount: 500, deliverable: "RAG知识库集成", acceptanceType: "manual", deadline: "3天" },
  ]);

  const [logs, setLogs] = useState<string[]>([]);
  const [contractDeployed, setContractDeployed] = useState(false);

  const [penaltyType, setPenaltyType] = useState("delay_daily");
  const [timeoutAction, setTimeoutAction] = useState("auto_pass");
  const [penaltyValue, setPenaltyValue] = useState("1.5");

  const totalAmount = stages.reduce((sum, s) => sum + (Number(s.amount) || 0), 0);

  const addLogEvent = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, `> [${time}] ${msg}`]);
  };

  const addStage = () => {
    const newId = Date.now();
    setStages([
      ...stages,
      {
        id: newId,
        name: `交付阶段 ${stages.length + 1}`,
        amount: 500,
        deliverable: `交付物说明可自定义`,
        acceptanceType: 'manual',
        deadline: '7 days',
      }
    ]);
    addLogEvent(`📌 新增阶段: ${newId}, 当前共 ${stages.length + 1} 个验收里程碑`);
  };

  const removeStage = (id: number) => {
    setStages(stages.filter(s => s.id !== id));
    addLogEvent(`🗑️ 移除了阶段 ID:${id}`);
  };

  const updateStage = (id: number, field: keyof Stage, value: string | number) => {
    setStages(stages.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const deployContract = () => {
    if (stages.length === 0) {
      addLogEvent("❌ 部署失败: 至少需要定义一个工作阶段");
      showToast("请至少添加一个阶段", "error");
      return;
    }
    setContractDeployed(true);
    const contractId = `CT_${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    addLogEvent(`✅ 智能合约部署 | ID: ${contractId} | 总额: $${totalAmount} CNY`);
    addLogEvent(`⚙️ 罚则模式: ${penaltyType} 参数: ${penaltyValue}`);
    addLogEvent(`🔄 状态机初始化: 阶段1 [待执行] -> 等待甲方签署资金锁定`);
    showToast("智能协议部署成功", "success");
  };

  const simulateAction = (type: string) => {
    if (!contractDeployed) {
      addLogEvent("⚠️ 请先部署/生成合约实例");
      showToast("请先生成智能协议", "warning");
      return;
    }
    if (type === 'submit') {
      addLogEvent(`📦 调用 submitDelivery, 阶段1, proofHash: QmDeliver...`);
      addLogEvent(`⏳ 状态变更: 阶段1 → [待验收] , 等待甲方调用 confirmAcceptance 或超时触发`);
    } else if (type === 'accept') {
      addLogEvent(`✅ 甲方调用 confirmAcceptance(阶段1) → 验收通过, 执行结算支付引擎`);
      addLogEvent(`💰 自动划扣: 锁定资金解付至乙方钱包，阶段1完成 | 阶段2进入待执行`);
    } else if (type === 'penalty') {
      addLogEvent(`⚖️ triggerPenalty() -> 罚则生效: ${penaltyType}, 金额/比例 ${penaltyValue}。将扣除保证金或降低结算金额。`);
      addLogEvent(`🔁 状态机转入争议处理/修改重试，同时通知仲裁中间件。`);
    } else if (type === 'state') {
      addLogEvent(`🔍 getContractState 返回: 阶段1待验收, 总锁定资金池稳定, 仲裁未介入。`);
    }
  };

  return (
    <div style={{ paddingBottom: 40 }}>
      <div className="main-header">
        <div>
          <h2 style={{ background: "linear-gradient(135deg, #0B2B5E, #2C5F9A)", WebkitBackgroundClip: "text", color: "transparent" }}>
            <span style={{ fontSize: 24, marginRight: 8 }}>📝</span>智能协议工坊
          </h2>
          <p style={{ marginTop: 8, color: "#636E72" }}>基于链上/链下混合合约模型 | 分阶段验收 · 自动划扣 · 罚则配置 | 仲裁预留接口</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 28, flexWrap: "wrap", alignItems: "flex-start" }}>
        {/* 左侧配置区 */}
        <div style={{ flex: 2, minWidth: 320 }}>
          {/* 1. 基础信息卡片 */}
          <div className="card" style={{ marginBottom: 28 }}>
            <div className="card-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontSize: 18 }}>📢 合约基础信息</h3>
              <span className="task-tag type" style={{ background: "#EFF6FF", color: "#1E4A7A", border: "none" }}>混合合约 (链上+链下存证)</span>
            </div>
            <div className="card-body">
              <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#1E2A44" }}>合约名称</label>
                  <input type="text" defaultValue="AI内容流水线SOP交付协议" style={{ width: "100%", padding: "10px 14px", border: "1px solid #CFDFE9", borderRadius: 8, fontSize: 14 }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#1E2A44" }}>版本/模板ID</label>
                  <input type="text" defaultValue="v2.0_MultiStage" style={{ width: "100%", padding: "10px 14px", border: "1px solid #CFDFE9", borderRadius: 8, fontSize: 14 }} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#1E2A44" }}>甲方（发包方）DID/钱包地址</label>
                  <input type="text" placeholder="did:ethr:0x71C..." style={{ width: "100%", padding: "10px 14px", border: "1px solid #CFDFE9", borderRadius: 8, fontSize: 14 }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#1E2A44" }}>乙方（服务方）DID/钱包地址</label>
                  <input type="text" placeholder="did:ethr:0x9f4..." style={{ width: "100%", padding: "10px 14px", border: "1px solid #CFDFE9", borderRadius: 8, fontSize: 14 }} />
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#1E2A44" }}>🔗 链下合同文本哈希（存证）</label>
                <input type="text" defaultValue="0x7f9e2d8a...完整条款已存证" style={{ width: "100%", padding: "10px 14px", border: "1px solid #CFDFE9", borderRadius: 8, fontSize: 14 }} />
              </div>
            </div>
          </div>

          {/* 2. 阶段与验收配置 */}
          <div className="card" style={{ marginBottom: 28 }}>
            <div className="card-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontSize: 18 }}>📑 分阶段 & 验收规则</h3>
              <button onClick={addStage} className="task-btn outline" style={{ background: "#EFF6FF", color: "#1E4A7A", border: "none" }}>+ 添加阶段</button>
            </div>
            <div className="card-body">
              {stages.length === 0 ? (
                <div style={{ textAlign: "center", color: "#7F8FA4", padding: 20, background: "#F8FAFE", borderRadius: 12 }}>
                  暂无阶段，点击“添加阶段”定义分阶段验收流水线
                </div>
              ) : (
                stages.map((stage, idx) => (
                  <div key={stage.id} style={{ background: "#F9FBFE", border: "1px solid #E5EDF5", borderRadius: 12, padding: 16, marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                      <span style={{ fontWeight: 600, color: "#2D3436" }}>
                        阶段 {idx + 1}: {stage.name} <span className="task-tag type" style={{ background: "#EFF6FF", color: "#1E4A7A", border: "none", marginLeft: 8 }}>待执行 → 待验收 → 解付</span>
                      </span>
                      <button onClick={() => removeStage(stage.id)} style={{ background: "none", border: "none", color: "#EF4444", cursor: "pointer" }}>🗑️</button>
                    </div>
                    <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
                      <div style={{ flex: 1 }}>
                        <label style={{ display: "block", fontSize: 12, color: "#636E72", marginBottom: 4 }}>结算金额 (CNY)</label>
                        <input type="number" value={stage.amount} onChange={(e) => updateStage(stage.id, "amount", e.target.value)} style={{ width: "100%", padding: "8px 12px", border: "1px solid #CFDFE9", borderRadius: 6, fontSize: 13 }} />
                      </div>
                      <div style={{ flex: 2 }}>
                        <label style={{ display: "block", fontSize: 12, color: "#636E72", marginBottom: 4 }}>交付物预期/验收标准摘要</label>
                        <input type="text" value={stage.deliverable} onChange={(e) => updateStage(stage.id, "deliverable", e.target.value)} style={{ width: "100%", padding: "8px 12px", border: "1px solid #CFDFE9", borderRadius: 6, fontSize: 13 }} />
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 16 }}>
                      <div style={{ flex: 2 }}>
                        <label style={{ display: "block", fontSize: 12, color: "#636E72", marginBottom: 4 }}>验收方式</label>
                        <select value={stage.acceptanceType} onChange={(e) => updateStage(stage.id, "acceptanceType", e.target.value)} style={{ width: "100%", padding: "8px 12px", border: "1px solid #CFDFE9", borderRadius: 6, fontSize: 13, background: "white" }}>
                          <option value="manual">手动确认（甲方链上签名）</option>
                          <option value="oracle">预言机验证 (API/数据源)</option>
                          <option value="timeout_default">超时默认通过</option>
                        </select>
                      </div>
                      <div style={{ flex: 1 }}>
                        <label style={{ display: "block", fontSize: 12, color: "#636E72", marginBottom: 4 }}>交付截止时间</label>
                        <input type="text" value={stage.deadline} onChange={(e) => updateStage(stage.id, "deadline", e.target.value)} style={{ width: "100%", padding: "8px 12px", border: "1px solid #CFDFE9", borderRadius: 6, fontSize: 13 }} />
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* 罚则区块 */}
              <div style={{ background: "#FFFBF5", borderLeft: "4px solid #F59E0B", borderRadius: "0 12px 12px 0", padding: 16, marginTop: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <strong style={{ color: "#B45309" }}>⚖️ 全局罚则预设 (Penalty Rules)</strong>
                  <span className="task-tag type" style={{ background: "#FEF3C7", color: "#92400E", border: "none" }}>可组合触发</span>
                </div>
                <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
                  <select value={penaltyType} onChange={(e) => setPenaltyType(e.target.value)} style={{ flex: 2, padding: "8px 12px", border: "1px solid #FCD34D", borderRadius: 6, fontSize: 13, background: "white" }}>
                    <option value="delay_daily">延期按日累加违约金 (≤30%总额)</option>
                    <option value="fixed_amount">固定金额罚没 (从保证金扣除)</option>
                    <option value="cumulative_rework">多次返工累积罚金 (每次扣减)</option>
                  </select>
                  <input type="number" value={penaltyValue} onChange={(e) => setPenaltyValue(e.target.value)} placeholder="金额/日费率" style={{ flex: 1, padding: "8px 12px", border: "1px solid #FCD34D", borderRadius: 6, fontSize: 13 }} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, color: "#92400E", marginBottom: 4 }}>保证金比例 (%) 甲方/乙方锁定</label>
                  <div style={{ display: "flex", gap: 16, alignItems: "center", fontSize: 13, color: "#B45309" }}>
                    <input type="number" defaultValue="10" style={{ width: 60, padding: "6px", border: "1px solid #FCD34D", borderRadius: 6 }} /> % 甲方
                    <input type="number" defaultValue="5" style={{ width: 60, padding: "6px", border: "1px solid #FCD34D", borderRadius: 6 }} /> % 乙方
                  </div>
                  <p style={{ fontSize: 11, color: "#D97706", marginTop: 8 }}>※ 验收不通过时, 罚金从责任方保证金划扣/或扣减待付结算款</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. 仲裁与高级配置 */}
          <div className="card" style={{ marginBottom: 28 }}>
            <div className="card-header">
              <h3 style={{ fontSize: 18 }}>⚖️ 仲裁 & 超时机制</h3>
            </div>
            <div className="card-body">
              <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
                <div style={{ flex: 2 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#1E2A44" }}>⏱️ 验收超时默认机制</label>
                  <select value={timeoutAction} onChange={(e) => setTimeoutAction(e.target.value)} style={{ width: "100%", padding: "10px 14px", border: "1px solid #CFDFE9", borderRadius: 8, fontSize: 14, background: "white" }}>
                    <option value="auto_pass">超时自动验收通过 → 解付资金</option>
                    <option value="auto_remind">超时触发提醒 & 延期罚则启动</option>
                    <option value="escalate">超时争议升级 → 仲裁者干预</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#1E2A44" }}>超时窗口（小时）</label>
                  <input type="number" defaultValue="72" style={{ width: "100%", padding: "10px 14px", border: "1px solid #CFDFE9", borderRadius: 8, fontSize: 14 }} />
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#1E2A44" }}>链下仲裁者 DID / 节点地址（预留）</label>
                <input type="text" defaultValue="did:example:beijing_court_node" style={{ width: "100%", padding: "10px 14px", border: "1px solid #CFDFE9", borderRadius: 8, fontSize: 14 }} />
              </div>
            </div>
          </div>

          <button onClick={deployContract} className="header-btn primary" style={{ width: "100%", padding: 16, fontSize: 16, borderRadius: 12, justifyContent: "center" }}>
            🚀 生成智能协议 & 预览合约实例
          </button>
        </div>

        {/* 右侧摘要 & 模拟调用 API */}
        <div style={{ flex: 1.2, minWidth: 280 }}>
          <div className="card" style={{ marginBottom: 28 }}>
            <div className="card-header">
              <h3 style={{ fontSize: 18 }}>👁️ 协议实例摘要</h3>
            </div>
            <div className="card-body">
              {contractDeployed ? (
                <div style={{ background: "#F8FAFE", borderRadius: 12, padding: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "#636E72" }}>当前状态:</span>
                    <span style={{ background: "#2B5797", color: "white", padding: "2px 8px", borderRadius: 4, fontSize: 11 }}>ACTIVE · 等待阶段1交付</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "#636E72" }}>总资金池 (CNY):</span>
                    <span style={{ fontWeight: 600 }}>${totalAmount.toFixed(2)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "#636E72" }}>总阶段数:</span>
                    <span style={{ fontWeight: 600 }}>{stages.length}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "#636E72" }}>罚则模式:</span>
                    <span style={{ fontWeight: 600 }}>{penaltyType === 'delay_daily' ? '延期按日累加' : penaltyType === 'fixed_amount' ? '固定金额罚没' : '累积罚金'}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                    <span style={{ color: "#636E72" }}>验收超时:</span>
                    <span style={{ fontWeight: 600 }}>{timeoutAction === 'auto_pass' ? '自动通过' : timeoutAction === 'auto_remind' ? '延期罚则启动' : '升级仲裁'}</span>
                  </div>
                </div>
              ) : (
                <div style={{ background: "#F8FAFE", borderRadius: 12, padding: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "#636E72" }}>总阶段数:</span>
                    <span style={{ fontWeight: 600 }}>{stages.length}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "#636E72" }}>总资金池 (CNY):</span>x``
                    <span style={{ fontWeight: 600 }}>${totalAmount.toFixed(2)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "#636E72" }}>罚则模式:</span>
                    <span style={{ fontWeight: 600 }}>{penaltyType === 'delay_daily' ? '延期按日累加' : penaltyType === 'fixed_amount' ? '固定金额罚没' : '累积罚金'}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                    <span style={{ color: "#636E72" }}>验收默认:</span>
                    <span style={{ fontWeight: 600 }}>{timeoutAction === 'auto_pass' ? '自动通过' : timeoutAction === 'auto_remind' ? '延期罚则启动' : '升级仲裁'}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="card-body" style={{ borderTop: "1px solid #EEF2F8" }}>
              <h4 style={{ fontSize: 14, marginBottom: 12 }}>🔌 模拟 API 交互 (事件驱动)</h4>
              <div style={{ background: "#F1F5F9", borderRadius: 12, padding: 12, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
                  <span style={{ fontFamily: "monospace", color: "#476582" }}>submitDelivery(1)</span>
                  <button onClick={() => simulateAction('submit')} className="task-btn outline" style={{ padding: "4px 8px", fontSize: 11 }}>模拟交付</button>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
                  <span style={{ fontFamily: "monospace", color: "#476582" }}>confirmAcceptance()</span>
                  <button onClick={() => simulateAction('accept')} className="task-btn outline" style={{ padding: "4px 8px", fontSize: 11 }}>模拟验收通过</button>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
                  <span style={{ fontFamily: "monospace", color: "#476582" }}>triggerPenalty()</span>
                  <button onClick={() => simulateAction('penalty')} className="task-btn outline" style={{ padding: "4px 8px", fontSize: 11 }}>触发罚则</button>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
                  <span style={{ fontFamily: "monospace", color: "#476582" }}>getContractState()</span>
                  <button onClick={() => simulateAction('state')} className="task-btn outline" style={{ padding: "4px 8px", fontSize: 11 }}>查询状态</button>
                </div>
              </div>

              <div style={{ marginTop: 16, background: "#0F172A", color: "#b9e6ff", borderRadius: 12, padding: 12, fontSize: 11, fontFamily: "monospace", height: 160, overflowY: "auto" }}>
                <div>&gt; 系统就绪, 等待配置合约实例</div>
                {logs.map((log, i) => (
                  <div key={i} style={{ marginTop: 4 }}>{log}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{ fontSize: 24 }}>🛡️</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>法律锚定</div>
                <div style={{ fontSize: 12, color: "#636E72", lineHeight: 1.5 }}>
                  链上哈希存证 + 链下仲裁者角色。合约底层可接入 Stability 预言机与多签托管。
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}