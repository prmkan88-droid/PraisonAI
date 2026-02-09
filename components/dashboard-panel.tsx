"use client"

import {
  Bot,
  Workflow,
  Wrench,
  Brain,
  Cpu,
  Layers,
  ArrowRight,
  Activity,
  Clock,
} from "lucide-react"

interface DashboardPanelProps {
  onNavigate: (tab: string) => void
}

const stats = [
  { label: "Agents", value: "3", icon: Bot, change: "Ready" },
  { label: "Workflows", value: "4", icon: Workflow, change: "Patterns" },
  { label: "Tools", value: "12", icon: Wrench, change: "Available" },
  { label: "LLM Providers", value: "7", icon: Cpu, change: "Supported" },
]

const quickActions = [
  {
    title: "Create Agent",
    description: "Define a new AI agent with custom instructions, tools, and LLM provider.",
    icon: Bot,
    tab: "agents",
  },
  {
    title: "Configure Workflow",
    description: "Set up sequential, parallel, or orchestrator-workers execution patterns.",
    icon: Workflow,
    tab: "workflows",
  },
  {
    title: "Browse Examples",
    description: "Explore 100+ ready-to-use examples across agents, MCP, memory, and more.",
    icon: Layers,
    tab: "examples",
  },
  {
    title: "Environment Setup",
    description: "Configure API keys, model providers, and workspace settings.",
    icon: Brain,
    tab: "settings",
  },
]

const recentActivity = [
  { action: "Agent created", detail: "ResearchAgent - Research Analyst", time: "2 min ago" },
  { action: "Workflow configured", detail: "Sequential pipeline with 3 tasks", time: "15 min ago" },
  { action: "Tool registered", detail: "duckduckgo search integration", time: "1 hour ago" },
  { action: "Environment updated", detail: "OPENAI_API_KEY configured", time: "2 hours ago" },
  { action: "Example imported", detail: "orchestrator-workers.py", time: "3 hours ago" },
]

export function DashboardPanel({ onNavigate }: DashboardPanelProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">
          Workspace Dashboard
        </h1>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Build, manage, and deploy multi-AI agent systems with PraisonAI.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-xs font-medium text-primary">{stat.change}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Quick Actions
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <button
                key={action.title}
                onClick={() => onNavigate(action.tab)}
                className="group flex items-start gap-4 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/40 hover:bg-accent"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-card-foreground">
                      {action.title}
                    </h3>
                    <ArrowRight className="h-3 w-3 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {action.description}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Recent Activity
        </h2>
        <div className="rounded-xl border border-border bg-card">
          {recentActivity.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 border-b border-border px-4 py-3 last:border-b-0"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Activity className="h-3.5 w-3.5 text-primary" />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="truncate text-sm font-medium text-card-foreground">{item.action}</p>
                <p className="truncate text-xs text-muted-foreground">{item.detail}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
