"use client"

import { useState } from "react"
import { WorkspaceSidebar } from "@/components/workspace-sidebar"
import { DashboardPanel } from "@/components/dashboard-panel"
import { ProjectStructurePanel } from "@/components/project-structure-panel"
import { AgentBuilderPanel } from "@/components/agent-builder-panel"
import { WorkflowPanel } from "@/components/workflow-panel"
import { ExamplesPanel } from "@/components/examples-panel"
import { SettingsPanel } from "@/components/settings-panel"

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard")

  function renderPanel() {
    switch (activeTab) {
      case "dashboard":
        return <DashboardPanel onNavigate={setActiveTab} />
      case "structure":
        return <ProjectStructurePanel />
      case "agents":
        return <AgentBuilderPanel />
      case "workflows":
        return <WorkflowPanel />
      case "examples":
        return <ExamplesPanel />
      case "settings":
        return <SettingsPanel />
      default:
        return <DashboardPanel onNavigate={setActiveTab} />
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <WorkspaceSidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl p-6 lg:p-8">
          {renderPanel()}
        </div>
      </main>
    </div>
  )
}
