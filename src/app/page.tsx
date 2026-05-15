"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import HomePage from "@/components/HomePage";
import CommunityPage from "@/components/CommunityPage";
import TaskCenterPage from "@/components/TaskCenterPage";
import AIExpertPage from "@/components/AIExpertPage";
import BusinessCenterPage from "@/components/BusinessCenterPage";
import MyOPCPage from "@/components/MyOPCPage";
import MyAgentPage from "@/components/MyAgentPage";
import MyWorkflowPage from "@/components/MyWorkflowPage";
import OPCWorkbenchPage from "@/components/OPCWorkbenchPage";
import PointsMallPage from "@/components/PointsMallPage";
import OPCContractPage from "@/components/OPCContractPage";
import AIManagerChatPage from "@/components/AIManagerChatPage";

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const [toast, setToast] = useState<{ message: string; type: string } | null>(null);

  const showToast = (message: string, type: string = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="layout">
      {activeTab !== "opc-workbench" && <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />}
      <main className="main-content" style={activeTab === "opc-workbench" ? { padding: 0 } : {}}>
        {activeTab === "home" && <HomePage showToast={showToast} />}
        {activeTab === "community" && <CommunityPage showToast={showToast} />}
        {activeTab === "tasks" && <TaskCenterPage showToast={showToast} />}
        {activeTab === "ai-expert" && <AIExpertPage showToast={showToast} />}
        {activeTab === "business" && <BusinessCenterPage showToast={showToast} />}
        {activeTab === "content-studio" && <MyOPCPage showToast={showToast} />}
        {activeTab === "my-agent" && <MyAgentPage showToast={showToast} />}
        {activeTab === "my-workflow" && <MyWorkflowPage showToast={showToast} />}
        {activeTab === "opc-workbench" && <OPCWorkbenchPage showToast={showToast} onBack={() => setActiveTab("community")} />}
        {activeTab === "points-mall" && <PointsMallPage showToast={showToast} />}
        {activeTab === "contract" && <OPCContractPage showToast={showToast} />}
        {activeTab === "ai-manager" && <AIManagerChatPage showToast={showToast} />}
      </main>

      {toast && (
        <div className={`toast-notification ${toast.type}`}>
          <span>{toast.type === "success" ? "✓" : toast.type === "warning" ? "!" : "ℹ"}</span>
          {toast.message}
        </div>
      )}
    </div>
  );
}
