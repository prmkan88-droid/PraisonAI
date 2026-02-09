export interface FileNode {
  name: string
  type: "file" | "directory"
  children?: FileNode[]
  language?: string
  description?: string
}

export interface AgentConfig {
  id: string
  name: string
  role: string
  goal: string
  backstory: string
  llm: string
  tools: string[]
  selfReflect: boolean
}

export interface WorkflowPattern {
  id: string
  name: string
  description: string
  type: "sequential" | "parallel" | "workflow" | "orchestrator"
  agents: number
  tasks: number
}

export interface ExampleEntry {
  id: string
  name: string
  category: string
  path: string
  description: string
  tags: string[]
}

export const projectStructure: FileNode = {
  name: "praisonai-workspace",
  type: "directory",
  children: [
    {
      name: "agents",
      type: "directory",
      description: "Agent definitions and configurations",
      children: [
        { name: "research_agent.py", type: "file", language: "python", description: "Web research and data gathering agent" },
        { name: "analysis_agent.py", type: "file", language: "python", description: "Data analysis and categorization agent" },
        { name: "writer_agent.py", type: "file", language: "python", description: "Content generation and formatting agent" },
        { name: "__init__.py", type: "file", language: "python", description: "Package initialization" },
      ],
    },
    {
      name: "tools",
      type: "directory",
      description: "Custom tool implementations",
      children: [
        { name: "web_search.py", type: "file", language: "python", description: "DuckDuckGo search integration" },
        { name: "data_processor.py", type: "file", language: "python", description: "Data transformation utilities" },
        { name: "file_handler.py", type: "file", language: "python", description: "File I/O operations" },
        { name: "__init__.py", type: "file", language: "python", description: "Package initialization" },
      ],
    },
    {
      name: "workflows",
      type: "directory",
      description: "Workflow definitions and orchestration",
      children: [
        { name: "sequential.py", type: "file", language: "python", description: "Sequential task execution" },
        { name: "parallel.py", type: "file", language: "python", description: "Parallel task execution" },
        { name: "orchestrator.py", type: "file", language: "python", description: "Orchestrator-workers pattern" },
        { name: "router.py", type: "file", language: "python", description: "Decision-based routing" },
      ],
    },
    {
      name: "config",
      type: "directory",
      description: "Configuration files",
      children: [
        { name: "agents.yaml", type: "file", language: "yaml", description: "Agent YAML definitions" },
        { name: "settings.yaml", type: "file", language: "yaml", description: "Workspace settings" },
        { name: ".env", type: "file", description: "Environment variables" },
      ],
    },
    {
      name: "memory",
      type: "directory",
      description: "Memory and knowledge storage",
      children: [
        { name: "chroma_db", type: "directory", description: "ChromaDB vector store" },
        { name: "memory.db", type: "file", description: "SQLite memory database" },
      ],
    },
    { name: "main.py", type: "file", language: "python", description: "Entry point for the workspace" },
    { name: "pyproject.toml", type: "file", language: "toml", description: "Project dependencies and metadata" },
    { name: "README.md", type: "file", language: "markdown", description: "Workspace documentation" },
  ],
}

export const defaultAgents: AgentConfig[] = [
  {
    id: "research-agent",
    name: "ResearchAgent",
    role: "Research Analyst",
    goal: "Research and document key information about topics",
    backstory: "Expert at analyzing and storing information in memory",
    llm: "gpt-4o",
    tools: ["duckduckgo", "web_scraper"],
    selfReflect: true,
  },
  {
    id: "code-agent",
    name: "CodeAgent",
    role: "Software Developer",
    goal: "Write clean, efficient, and well-documented code",
    backstory: "Experienced software engineer specializing in Python",
    llm: "gpt-4o",
    tools: ["code_interpreter", "file_handler"],
    selfReflect: true,
  },
  {
    id: "data-agent",
    name: "DataAgent",
    role: "Data Analyst",
    goal: "Process, analyze, and visualize data",
    backstory: "Specialist in data analysis and categorization",
    llm: "gpt-4o-mini",
    tools: ["data_processor", "csv_reader"],
    selfReflect: false,
  },
]

export const workflowPatterns: WorkflowPattern[] = [
  {
    id: "sequential",
    name: "Sequential",
    description: "Tasks execute one after another in order. Each task receives the output of the previous task.",
    type: "sequential",
    agents: 3,
    tasks: 3,
  },
  {
    id: "parallel",
    name: "Parallel",
    description: "Multiple tasks execute simultaneously. Results are gathered and combined at the end.",
    type: "parallel",
    agents: 4,
    tasks: 4,
  },
  {
    id: "workflow",
    name: "Workflow",
    description: "Directed graph with decision nodes, loops, and conditional branching between tasks.",
    type: "workflow",
    agents: 5,
    tasks: 6,
  },
  {
    id: "orchestrator",
    name: "Orchestrator-Workers",
    description: "A router agent distributes tasks to specialized workers, then a synthesizer combines results.",
    type: "orchestrator",
    agents: 5,
    tasks: 5,
  },
]

export const exampleEntries: ExampleEntry[] = [
  { id: "1", name: "Single Agent", category: "Agents", path: "examples/python/agents/single-agent.py", description: "Basic single agent setup", tags: ["beginner", "agent"] },
  { id: "2", name: "Research Agent", category: "Agents", path: "examples/python/agents/research-agent.py", description: "Web research agent with DuckDuckGo", tags: ["research", "tools"] },
  { id: "3", name: "Code Agent", category: "Agents", path: "examples/python/agents/code-agent.py", description: "Code generation and execution", tags: ["code", "interpreter"] },
  { id: "4", name: "Multi-Agent API", category: "API", path: "examples/python/api/multi-agent-api.py", description: "REST API with multiple agents", tags: ["api", "multi-agent"] },
  { id: "5", name: "Simple API", category: "API", path: "examples/python/api/simple-api.py", description: "Minimal API endpoint", tags: ["api", "beginner"] },
  { id: "6", name: "MCP Server", category: "MCP", path: "examples/python/api/simple-mcp-server.py", description: "Model Context Protocol server", tags: ["mcp", "server"] },
  { id: "7", name: "Orchestrator-Workers", category: "General", path: "examples/python/general/orchestrator-workers.py", description: "Router with specialized workers", tags: ["workflow", "orchestrator"] },
  { id: "8", name: "Memory Example", category: "Memory", path: "examples/python/general/memory_example.py", description: "Short and long-term memory", tags: ["memory", "rag"] },
  { id: "9", name: "Workflow Basic", category: "General", path: "examples/python/general/workflow_example_basic.py", description: "Basic workflow with decisions", tags: ["workflow", "beginner"] },
  { id: "10", name: "GitHub MCP", category: "MCP", path: "examples/python/mcp/github-mcp.py", description: "GitHub integration via MCP", tags: ["mcp", "github"] },
  { id: "11", name: "Knowledge Agents", category: "Concepts", path: "examples/python/concepts/knowledge-agents.py", description: "Agents with knowledge bases", tags: ["knowledge", "rag"] },
  { id: "12", name: "Self-Reflection", category: "Concepts", path: "examples/python/concepts/self-reflection-details.py", description: "Agent self-reflection patterns", tags: ["reflection", "advanced"] },
  { id: "13", name: "CSV Processing", category: "Concepts", path: "examples/python/concepts/csv-processing-agents.py", description: "Process CSV data with agents", tags: ["data", "csv"] },
  { id: "14", name: "Image Agent", category: "Agents", path: "examples/python/agents/image-agent.py", description: "Multi-modal image analysis", tags: ["multimodal", "image"] },
  { id: "15", name: "Guardrails", category: "Guardrails", path: "examples/python/guardrails/comprehensive-guardrails-example.py", description: "Safety guardrails for agents", tags: ["safety", "guardrails"] },
  { id: "16", name: "Graph Memory", category: "Memory", path: "examples/python/memory/graph-memory-agent.py", description: "Graph-based knowledge memory", tags: ["memory", "graph"] },
]

export const supportedLLMs = [
  { provider: "OpenAI", models: ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "gpt-3.5-turbo", "o1-preview", "o1-mini"] },
  { provider: "Anthropic", models: ["claude-3-opus", "claude-3-sonnet", "claude-3-haiku", "claude-3.5-sonnet"] },
  { provider: "Google", models: ["gemini-pro", "gemini-1.5-pro", "gemini-1.5-flash"] },
  { provider: "xAI", models: ["grok-2", "grok-2-mini"] },
  { provider: "Meta", models: ["llama-3.1-70b", "llama-3.1-8b", "llama-3.2-90b"] },
  { provider: "DeepSeek", models: ["deepseek-chat", "deepseek-coder"] },
  { provider: "Ollama", models: ["llama3", "mistral", "codellama", "phi3"] },
]

export const availableTools = [
  { name: "duckduckgo", category: "Search", description: "Web search via DuckDuckGo" },
  { name: "web_scraper", category: "Search", description: "Scrape web page content" },
  { name: "code_interpreter", category: "Code", description: "Execute Python code" },
  { name: "file_handler", category: "IO", description: "Read and write files" },
  { name: "csv_reader", category: "Data", description: "Parse CSV files" },
  { name: "data_processor", category: "Data", description: "Transform and analyze data" },
  { name: "wikipedia", category: "Search", description: "Search Wikipedia articles" },
  { name: "arxiv", category: "Search", description: "Search academic papers" },
  { name: "calculator", category: "Math", description: "Mathematical computations" },
  { name: "json_parser", category: "Data", description: "Parse and validate JSON" },
  { name: "image_analyzer", category: "Vision", description: "Analyze images" },
  { name: "pdf_reader", category: "IO", description: "Extract text from PDFs" },
]

export const environmentVariables = [
  { key: "OPENAI_API_KEY", description: "OpenAI API authentication key", required: true, set: false },
  { key: "ANTHROPIC_API_KEY", description: "Anthropic Claude API key", required: false, set: false },
  { key: "GOOGLE_API_KEY", description: "Google Gemini API key", required: false, set: false },
  { key: "XAI_API_KEY", description: "xAI Grok API key", required: false, set: false },
  { key: "PRAISON_CONFIG_DIR", description: "Config directory path", required: false, set: true },
  { key: "CHAINLIT_AUTH_SECRET", description: "Chainlit authentication secret", required: false, set: false },
]
