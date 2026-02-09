"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { projectStructure, type FileNode } from "@/lib/workspace-data"
import {
  Folder,
  FolderOpen,
  FileText,
  FileCode2,
  Database,
  Settings2,
  ChevronRight,
  ChevronDown,
  Copy,
  Check,
  Terminal,
} from "lucide-react"

function getFileIcon(node: FileNode) {
  if (node.type === "directory") return null
  switch (node.language) {
    case "python":
      return <FileCode2 className="h-4 w-4 text-info" />
    case "yaml":
    case "toml":
      return <Settings2 className="h-4 w-4 text-warning" />
    case "markdown":
      return <FileText className="h-4 w-4 text-muted-foreground" />
    default:
      if (node.name.endsWith(".db")) return <Database className="h-4 w-4 text-primary" />
      if (node.name === ".env") return <Settings2 className="h-4 w-4 text-warning" />
      return <FileText className="h-4 w-4 text-muted-foreground" />
  }
}

function FileTreeNode({
  node,
  depth,
  selectedFile,
  onSelect,
}: {
  node: FileNode
  depth: number
  selectedFile: string | null
  onSelect: (node: FileNode) => void
}) {
  const [expanded, setExpanded] = useState(depth < 1)
  const isDir = node.type === "directory"
  const isSelected = selectedFile === node.name

  return (
    <div>
      <button
        onClick={() => {
          if (isDir) setExpanded(!expanded)
          onSelect(node)
        }}
        className={cn(
          "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-muted",
          isSelected && "bg-accent text-accent-foreground"
        )}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
      >
        {isDir ? (
          <>
            {expanded ? (
              <ChevronDown className="h-3 w-3 shrink-0 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground" />
            )}
            {expanded ? (
              <FolderOpen className="h-4 w-4 shrink-0 text-primary" />
            ) : (
              <Folder className="h-4 w-4 shrink-0 text-primary" />
            )}
          </>
        ) : (
          <>
            <span className="h-3 w-3 shrink-0" />
            {getFileIcon(node)}
          </>
        )}
        <span className={cn("truncate", isDir ? "font-medium text-foreground" : "text-card-foreground")}>
          {node.name}
        </span>
      </button>
      {isDir && expanded && node.children && (
        <div>
          {node.children.map((child) => (
            <FileTreeNode
              key={child.name}
              node={child}
              depth={depth + 1}
              selectedFile={selectedFile}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}

const codeSnippets: Record<string, string> = {
  "main.py": `from praisonaiagents import Agent, Task, PraisonAIAgents

# Import agents
from agents.research_agent import research_agent
from agents.analysis_agent import analysis_agent
from agents.writer_agent import writer_agent

# Define tasks
research_task = Task(
    description="Research the given topic thoroughly",
    expected_output="Comprehensive research findings",
    agent=research_agent,
    is_start=True,
    next_tasks=["analyze_task"],
)

analyze_task = Task(
    name="analyze_task",
    description="Analyze the research findings",
    expected_output="Structured analysis report",
    agent=analysis_agent,
    next_tasks=["write_task"],
)

write_task = Task(
    name="write_task",
    description="Write a polished report",
    expected_output="Final formatted report",
    agent=writer_agent,
)

# Create and run workflow
workflow = PraisonAIAgents(
    agents=[research_agent, analysis_agent, writer_agent],
    tasks=[research_task, analyze_task, write_task],
    process="workflow",
    verbose=True,
)

result = workflow.start()
print(result)`,
  "research_agent.py": `from praisonaiagents import Agent
from praisonaiagents.tools import duckduckgo

research_agent = Agent(
    name="ResearchAgent",
    role="Research Analyst",
    goal="Research and document key information",
    backstory="Expert at analyzing and storing information",
    tools=[duckduckgo],
    self_reflect=True,
    llm="gpt-4o",
)`,
  "analysis_agent.py": `from praisonaiagents import Agent

analysis_agent = Agent(
    name="AnalysisAgent",
    role="Data Analyst",
    goal="Analyze data and provide structured insights",
    backstory="Specialist in data analysis and categorization",
    self_reflect=True,
    llm="gpt-4o",
)`,
  "writer_agent.py": `from praisonaiagents import Agent

writer_agent = Agent(
    name="WriterAgent",
    role="Content Writer",
    goal="Write clear, engaging, well-structured content",
    backstory="Experienced technical writer and editor",
    self_reflect=False,
    llm="gpt-4o-mini",
)`,
  "pyproject.toml": `[project]
name = "praisonai-workspace"
version = "0.1.0"
description = "Multi-AI Agent Workspace"
requires-python = ">=3.10"
dependencies = [
    "praisonaiagents>=2.0.0",
    "python-dotenv>=1.0.0",
    "pydantic>=2.0.0",
]

[tool.setuptools]
packages = ["agents", "tools", "workflows"]`,
  "agents.yaml": `framework: praisonai
topic: Research and Analysis Pipeline

roles:
  research_agent:
    role: Research Analyst
    goal: Research topics thoroughly
    backstory: Expert researcher
    tools:
      - duckduckgo
    llm: gpt-4o

  analysis_agent:
    role: Data Analyst
    goal: Analyze research findings
    backstory: Data analysis specialist
    llm: gpt-4o`,
}

export function ProjectStructurePanel() {
  const [selectedFile, setSelectedFile] = useState<string | null>("main.py")
  const [selectedNode, setSelectedNode] = useState<FileNode | null>(null)
  const [copied, setCopied] = useState(false)

  function handleSelect(node: FileNode) {
    setSelectedFile(node.name)
    setSelectedNode(node)
  }

  function handleCopy() {
    const code = codeSnippets[selectedFile || ""]
    if (code) {
      navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const currentCode = selectedFile ? codeSnippets[selectedFile] : null

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">
          Project Structure
        </h1>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Recommended directory organization for a Python agentic workspace.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        {/* File Tree */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <FolderOpen className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-card-foreground">File Explorer</span>
            </div>
            <div className="p-2">
              <FileTreeNode
                node={projectStructure}
                depth={0}
                selectedFile={selectedFile}
                onSelect={handleSelect}
              />
            </div>
          </div>
        </div>

        {/* Code Preview / Details */}
        <div className="lg:col-span-3">
          {currentCode ? (
            <div className="rounded-xl border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <FileCode2 className="h-4 w-4 text-info" />
                  <span className="text-sm font-semibold text-card-foreground">{selectedFile}</span>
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
                <code className="font-mono">{currentCode}</code>
              </pre>
            </div>
          ) : selectedNode ? (
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-3">
                {selectedNode.type === "directory" ? (
                  <FolderOpen className="h-6 w-6 text-primary" />
                ) : (
                  getFileIcon(selectedNode)
                )}
                <div>
                  <h3 className="text-sm font-semibold text-card-foreground">{selectedNode.name}</h3>
                  {selectedNode.description && (
                    <p className="text-xs text-muted-foreground">{selectedNode.description}</p>
                  )}
                </div>
              </div>
              {selectedNode.type === "directory" && selectedNode.children && (
                <div className="mt-4">
                  <p className="mb-2 text-xs font-medium text-muted-foreground">
                    Contains {selectedNode.children.length} items
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedNode.children.map((child) => (
                      <span
                        key={child.name}
                        className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
                      >
                        {child.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex h-64 items-center justify-center rounded-xl border border-border bg-card">
              <p className="text-sm text-muted-foreground">Select a file to view details</p>
            </div>
          )}

          {/* CLI Quick Start */}
          <div className="mt-4 rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-card-foreground">Quick Start</span>
            </div>
            <div className="mt-3 space-y-2 font-mono text-xs">
              <div className="rounded-md bg-muted p-2 text-muted-foreground">
                <span className="text-primary">$</span> pip install praisonaiagents
              </div>
              <div className="rounded-md bg-muted p-2 text-muted-foreground">
                <span className="text-primary">$</span> export OPENAI_API_KEY=your-key-here
              </div>
              <div className="rounded-md bg-muted p-2 text-muted-foreground">
                <span className="text-primary">$</span> python main.py
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
