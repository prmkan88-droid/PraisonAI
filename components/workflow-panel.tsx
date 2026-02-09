"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { workflowPatterns, type WorkflowPattern } from "@/lib/workspace-data"
import {
  ArrowRight,
  ArrowDown,
  GitBranch,
  Layers,
  Bot,
  ListChecks,
  Copy,
  Check,
  Code2,
} from "lucide-react"

function WorkflowIcon({ type }: { type: WorkflowPattern["type"] }) {
  switch (type) {
    case "sequential":
      return <ArrowDown className="h-5 w-5 text-primary" />
    case "parallel":
      return <Layers className="h-5 w-5 text-primary" />
    case "workflow":
      return <GitBranch className="h-5 w-5 text-primary" />
    case "orchestrator":
      return <ListChecks className="h-5 w-5 text-primary" />
  }
}

function SequentialDiagram() {
  const steps = ["Research", "Analyze", "Write"]
  return (
    <div className="flex flex-col items-center gap-2 py-4">
      {steps.map((step, idx) => (
        <div key={step} className="flex flex-col items-center gap-2">
          <div className="flex h-12 w-32 items-center justify-center rounded-lg border border-primary/30 bg-primary/5">
            <div className="flex items-center gap-2">
              <Bot className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-medium text-foreground">{step}</span>
            </div>
          </div>
          {idx < steps.length - 1 && (
            <ArrowDown className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      ))}
    </div>
  )
}

function ParallelDiagram() {
  const workers = ["Worker A", "Worker B", "Worker C"]
  return (
    <div className="flex flex-col items-center gap-3 py-4">
      <div className="flex h-10 w-24 items-center justify-center rounded-lg border border-primary/30 bg-primary/5">
        <span className="text-xs font-medium text-foreground">Start</span>
      </div>
      <div className="h-4 w-px bg-border" />
      <div className="flex items-center gap-3">
        {workers.map((w) => (
          <div
            key={w}
            className="flex h-10 w-24 items-center justify-center rounded-lg border border-primary/30 bg-primary/5"
          >
            <div className="flex items-center gap-1.5">
              <Bot className="h-3 w-3 text-primary" />
              <span className="text-[10px] font-medium text-foreground">{w}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="h-4 w-px bg-border" />
      <div className="flex h-10 w-24 items-center justify-center rounded-lg border border-primary/30 bg-primary/5">
        <span className="text-xs font-medium text-foreground">Gather</span>
      </div>
    </div>
  )
}

function WorkflowDiagram() {
  return (
    <div className="flex flex-col items-center gap-2 py-4">
      <div className="flex h-10 w-28 items-center justify-center rounded-lg border border-primary/30 bg-primary/5">
        <span className="text-xs font-medium text-foreground">Collect</span>
      </div>
      <ArrowDown className="h-4 w-4 text-muted-foreground" />
      <div className="flex h-10 w-28 items-center justify-center rounded-lg border border-warning/40 bg-warning/5">
        <span className="text-xs font-medium text-foreground">Validate?</span>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] text-success">valid</span>
          <ArrowDown className="h-3 w-3 text-success" />
          <div className="flex h-10 w-24 items-center justify-center rounded-lg border border-primary/30 bg-primary/5">
            <span className="text-xs font-medium text-foreground">Process</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] text-destructive">invalid</span>
          <ArrowDown className="h-3 w-3 text-destructive" />
          <div className="flex h-10 w-24 items-center justify-center rounded-lg border border-border bg-muted/50">
            <span className="text-xs font-medium text-muted-foreground">Retry</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function OrchestratorDiagram() {
  return (
    <div className="flex flex-col items-center gap-2 py-4">
      <div className="flex h-10 w-28 items-center justify-center rounded-lg border border-primary/30 bg-primary/5">
        <span className="text-xs font-medium text-foreground">Router</span>
      </div>
      <div className="flex items-center gap-1">
        <ArrowDown className="h-4 w-4 -rotate-[30deg] text-muted-foreground" />
        <ArrowDown className="h-4 w-4 text-muted-foreground" />
        <ArrowDown className="h-4 w-4 rotate-[30deg] text-muted-foreground" />
      </div>
      <div className="flex items-center gap-2">
        {["W1", "W2", "W3"].map((w) => (
          <div
            key={w}
            className="flex h-10 w-16 items-center justify-center rounded-lg border border-primary/30 bg-primary/5"
          >
            <span className="text-[10px] font-medium text-foreground">{w}</span>
          </div>
        ))}
      </div>
      <ArrowDown className="h-4 w-4 text-muted-foreground" />
      <div className="flex h-10 w-28 items-center justify-center rounded-lg border border-primary/30 bg-primary/5">
        <span className="text-xs font-medium text-foreground">Synthesize</span>
      </div>
    </div>
  )
}

function DiagramForType({ type }: { type: WorkflowPattern["type"] }) {
  switch (type) {
    case "sequential":
      return <SequentialDiagram />
    case "parallel":
      return <ParallelDiagram />
    case "workflow":
      return <WorkflowDiagram />
    case "orchestrator":
      return <OrchestratorDiagram />
  }
}

const workflowCodeSnippets: Record<string, string> = {
  sequential: `from praisonaiagents import Agent, Task, PraisonAIAgents

agent1 = Agent(instructions="Research the topic")
agent2 = Agent(instructions="Analyze the findings")
agent3 = Agent(instructions="Write the report")

agents = PraisonAIAgents(
    agents=[agent1, agent2, agent3],
    process="sequential",
)
result = agents.start()`,

  parallel: `from praisonaiagents import Agent, Task, PraisonAIAgents

agents = [
    Agent(instructions="Handle subtask A"),
    Agent(instructions="Handle subtask B"),
    Agent(instructions="Handle subtask C"),
]

workflow = PraisonAIAgents(
    agents=agents,
    process="parallel",
)
result = workflow.start()`,

  workflow: `from praisonaiagents import Agent, Task, PraisonAIAgents

collector = Agent(name="Collector", role="Data collector")
validator = Agent(name="Validator", role="Data validator")
processor = Agent(name="Processor", role="Data processor")

collect_task = Task(
    name="collect", description="Collect data",
    agent=collector, is_start=True,
    next_tasks=["validate"],
)
validate_task = Task(
    name="validate", description="Validate data",
    agent=validator, task_type="decision",
    condition={
        "valid": ["process"],
        "invalid": ["collect"],
    },
)
process_task = Task(
    name="process", description="Process data",
    agent=processor,
)

workflow = PraisonAIAgents(
    agents=[collector, validator, processor],
    tasks=[collect_task, validate_task, process_task],
    process="workflow",
)
result = workflow.start()`,

  orchestrator: `from praisonaiagents import Agent, Task, PraisonAIAgents

router = Agent(name="Router", role="Task router",
    tools=[get_time_check])
worker1 = Agent(name="Worker1", role="Specialist")
worker2 = Agent(name="Worker2", role="Specialist")
synthesizer = Agent(name="Synthesizer", role="Combiner")

route_task = Task(
    name="route", description="Route to workers",
    agent=router, is_start=True,
    task_type="decision",
    condition={
        "1": ["worker1_task"],
        "2": ["worker2_task"],
    },
)
# ... worker tasks and synthesize task

workflow = PraisonAIAgents(
    agents=[router, worker1, worker2, synthesizer],
    tasks=[route_task, w1_task, w2_task, synth_task],
    process="workflow",
)
result = workflow.start()`,
}

export function WorkflowPanel() {
  const [selectedId, setSelectedId] = useState<string>("sequential")
  const [copied, setCopied] = useState(false)

  const selected = workflowPatterns.find((p) => p.id === selectedId)

  function handleCopy() {
    if (selected) {
      navigator.clipboard.writeText(workflowCodeSnippets[selected.id] || "")
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">
          Workflow Patterns
        </h1>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Choose an execution pattern for your multi-agent system.
        </p>
      </div>

      {/* Pattern Selector */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {workflowPatterns.map((pattern) => (
          <button
            key={pattern.id}
            onClick={() => setSelectedId(pattern.id)}
            className={cn(
              "flex flex-col items-center gap-2 rounded-xl border p-4 transition-colors",
              selectedId === pattern.id
                ? "border-primary/50 bg-accent"
                : "border-border bg-card hover:border-primary/30"
            )}
          >
            <WorkflowIcon type={pattern.type} />
            <span className="text-sm font-semibold text-card-foreground">{pattern.name}</span>
            <div className="flex items-center gap-2">
              <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                {pattern.agents} agents
              </span>
              <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                {pattern.tasks} tasks
              </span>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Visual Diagram */}
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-4 py-3">
              <h3 className="text-sm font-semibold text-card-foreground">{selected.name} Flow</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {selected.description}
              </p>
            </div>
            <div className="flex items-center justify-center p-4">
              <DiagramForType type={selected.type} />
            </div>
          </div>

          {/* Code */}
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-info" />
                <span className="text-sm font-semibold text-card-foreground">Implementation</span>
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
              <code className="font-mono">{workflowCodeSnippets[selected.id]}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}
