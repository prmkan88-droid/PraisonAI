"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  defaultAgents,
  supportedLLMs,
  availableTools,
  type AgentConfig,
} from "@/lib/workspace-data"
import {
  Bot,
  Plus,
  Trash2,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Wrench,
  Cpu,
  RotateCcw,
  Code2,
} from "lucide-react"

function AgentCard({
  agent,
  isSelected,
  onSelect,
  onDelete,
}: {
  agent: AgentConfig
  isSelected: boolean
  onSelect: () => void
  onDelete: () => void
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors",
        isSelected
          ? "border-primary/50 bg-accent"
          : "border-border bg-card hover:border-primary/30 hover:bg-accent/50"
      )}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <Bot className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="flex items-center gap-2">
          <h3 className="truncate text-sm font-semibold text-card-foreground">{agent.name}</h3>
          {agent.selfReflect && (
            <Sparkles className="h-3 w-3 shrink-0 text-primary" />
          )}
        </div>
        <p className="truncate text-xs text-muted-foreground">{agent.role}</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            {agent.llm}
          </span>
          <span className="text-[10px] text-muted-foreground">
            {agent.tools.length} tools
          </span>
        </div>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation()
          onDelete()
        }}
        className="shrink-0 rounded-md p-1 text-muted-foreground opacity-0 transition-opacity hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
        aria-label={`Delete ${agent.name}`}
        style={{ opacity: isSelected ? 1 : undefined }}
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </button>
  )
}

function AgentEditor({
  agent,
  onChange,
}: {
  agent: AgentConfig
  onChange: (updated: AgentConfig) => void
}) {
  const [showTools, setShowTools] = useState(false)
  const [showLLMs, setShowLLMs] = useState(false)
  const [copied, setCopied] = useState(false)

  function generateCode(): string {
    const toolImports = agent.tools.length > 0
      ? `\nfrom praisonaiagents.tools import ${agent.tools.join(", ")}`
      : ""
    const toolsParam = agent.tools.length > 0
      ? `\n    tools=[${agent.tools.join(", ")}],`
      : ""
    return `from praisonaiagents import Agent${toolImports}

${agent.name.toLowerCase()} = Agent(
    name="${agent.name}",
    role="${agent.role}",
    goal="${agent.goal}",
    backstory="${agent.backstory}",
    llm="${agent.llm}",${toolsParam}
    self_reflect=${agent.selfReflect ? "True" : "False"},
)`
  }

  function handleCopy() {
    navigator.clipboard.writeText(generateCode())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Name and Role */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Agent Name
          </label>
          <input
            type="text"
            value={agent.name}
            onChange={(e) => onChange({ ...agent, name: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Role
          </label>
          <input
            type="text"
            value={agent.role}
            onChange={(e) => onChange({ ...agent, role: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {/* Goal */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Goal</label>
        <textarea
          value={agent.goal}
          onChange={(e) => onChange({ ...agent, goal: e.target.value })}
          rows={2}
          className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Backstory */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Backstory</label>
        <textarea
          value={agent.backstory}
          onChange={(e) => onChange({ ...agent, backstory: e.target.value })}
          rows={2}
          className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* LLM Provider */}
      <div>
        <button
          onClick={() => setShowLLMs(!showLLMs)}
          className="flex w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-2 text-left text-sm"
        >
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-primary" />
            <span className="text-foreground">{agent.llm}</span>
          </div>
          {showLLMs ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        {showLLMs && (
          <div className="mt-2 max-h-48 overflow-y-auto rounded-lg border border-border bg-popover p-2">
            {supportedLLMs.map((provider) => (
              <div key={provider.provider} className="mb-2 last:mb-0">
                <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {provider.provider}
                </p>
                {provider.models.map((model) => (
                  <button
                    key={model}
                    onClick={() => {
                      onChange({ ...agent, llm: model })
                      setShowLLMs(false)
                    }}
                    className={cn(
                      "flex w-full rounded-md px-2 py-1.5 text-left text-xs transition-colors",
                      agent.llm === model
                        ? "bg-accent text-accent-foreground"
                        : "text-popover-foreground hover:bg-muted"
                    )}
                  >
                    {model}
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tools */}
      <div>
        <button
          onClick={() => setShowTools(!showTools)}
          className="flex w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-2 text-left text-sm"
        >
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-primary" />
            <span className="text-foreground">{agent.tools.length} tools selected</span>
          </div>
          {showTools ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        {showTools && (
          <div className="mt-2 max-h-48 overflow-y-auto rounded-lg border border-border bg-popover p-2">
            {availableTools.map((tool) => {
              const isActive = agent.tools.includes(tool.name)
              return (
                <button
                  key={tool.name}
                  onClick={() => {
                    const newTools = isActive
                      ? agent.tools.filter((t) => t !== tool.name)
                      : [...agent.tools, tool.name]
                    onChange({ ...agent, tools: newTools })
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left transition-colors",
                    isActive ? "bg-accent" : "hover:bg-muted"
                  )}
                >
                  <div>
                    <span className={cn("text-xs font-medium", isActive ? "text-accent-foreground" : "text-popover-foreground")}>
                      {tool.name}
                    </span>
                    <p className="text-[10px] text-muted-foreground">{tool.description}</p>
                  </div>
                  <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                    {tool.category}
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Self-Reflect Toggle */}
      <div className="flex items-center justify-between rounded-lg border border-input bg-background px-3 py-2">
        <div className="flex items-center gap-2">
          <RotateCcw className="h-4 w-4 text-primary" />
          <span className="text-sm text-foreground">Self-Reflection</span>
        </div>
        <button
          onClick={() => onChange({ ...agent, selfReflect: !agent.selfReflect })}
          className={cn(
            "relative h-6 w-11 rounded-full transition-colors",
            agent.selfReflect ? "bg-primary" : "bg-muted"
          )}
          role="switch"
          aria-checked={agent.selfReflect}
        >
          <span
            className={cn(
              "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-card transition-transform",
              agent.selfReflect && "translate-x-5"
            )}
          />
        </button>
      </div>

      {/* Generated Code */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-info" />
            <span className="text-xs font-semibold text-card-foreground">Generated Code</span>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-success" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
        <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-card-foreground">
          <code className="font-mono">{generateCode()}</code>
        </pre>
      </div>
    </div>
  )
}

export function AgentBuilderPanel() {
  const [agents, setAgents] = useState<AgentConfig[]>(defaultAgents)
  const [selectedId, setSelectedId] = useState<string>(defaultAgents[0].id)

  const selectedAgent = agents.find((a) => a.id === selectedId)

  function handleAdd() {
    const newAgent: AgentConfig = {
      id: `agent-${Date.now()}`,
      name: "NewAgent",
      role: "Specialist",
      goal: "Define the agent's goal",
      backstory: "Describe the agent's expertise",
      llm: "gpt-4o-mini",
      tools: [],
      selfReflect: false,
    }
    setAgents([...agents, newAgent])
    setSelectedId(newAgent.id)
  }

  function handleDelete(id: string) {
    const filtered = agents.filter((a) => a.id !== id)
    setAgents(filtered)
    if (selectedId === id && filtered.length > 0) {
      setSelectedId(filtered[0].id)
    }
  }

  function handleUpdate(updated: AgentConfig) {
    setAgents(agents.map((a) => (a.id === updated.id ? updated : a)))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">
            Agent Builder
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Configure AI agents with custom roles, tools, and LLM providers.
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          <span>New Agent</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Agent List */}
        <div className="flex flex-col gap-2 lg:col-span-2">
          {agents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              isSelected={selectedId === agent.id}
              onSelect={() => setSelectedId(agent.id)}
              onDelete={() => handleDelete(agent.id)}
            />
          ))}
        </div>

        {/* Editor */}
        <div className="lg:col-span-3">
          {selectedAgent ? (
            <AgentEditor agent={selectedAgent} onChange={handleUpdate} />
          ) : (
            <div className="flex h-64 items-center justify-center rounded-xl border border-border bg-card">
              <p className="text-sm text-muted-foreground">Select an agent to edit or create a new one</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
