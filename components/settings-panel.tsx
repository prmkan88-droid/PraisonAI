"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { environmentVariables, supportedLLMs } from "@/lib/workspace-data"
import {
  Key,
  Shield,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Server,
  Globe,
  Cpu,
  FolderCog,
} from "lucide-react"

export function SettingsPanel() {
  const [envVars, setEnvVars] = useState(environmentVariables)
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set())

  function toggleVisibility(key: string) {
    setVisibleKeys((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  function toggleSet(key: string) {
    setEnvVars((prev) =>
      prev.map((v) => (v.key === key ? { ...v, set: !v.set } : v))
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">
          Workspace Settings
        </h1>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Configure environment variables, API keys, and workspace preferences.
        </p>
      </div>

      {/* Environment Variables */}
      <div>
        <div className="mb-3 flex items-center gap-2">
          <Key className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Environment Variables
          </h2>
        </div>
        <div className="rounded-xl border border-border bg-card">
          {envVars.map((envVar, idx) => (
            <div
              key={envVar.key}
              className={cn(
                "flex items-center gap-4 px-4 py-3",
                idx < envVars.length - 1 && "border-b border-border"
              )}
            >
              <div className="flex-1 overflow-hidden">
                <div className="flex items-center gap-2">
                  <span className="truncate font-mono text-sm font-medium text-card-foreground">
                    {envVar.key}
                  </span>
                  {envVar.required && (
                    <span className="shrink-0 rounded bg-destructive/10 px-1.5 py-0.5 text-[10px] font-medium text-destructive">
                      Required
                    </span>
                  )}
                </div>
                <p className="truncate text-xs text-muted-foreground">{envVar.description}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  onClick={() => toggleVisibility(envVar.key)}
                  className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label={visibleKeys.has(envVar.key) ? "Hide value" : "Show value"}
                >
                  {visibleKeys.has(envVar.key) ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  onClick={() => toggleSet(envVar.key)}
                  className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs transition-colors hover:bg-muted"
                >
                  {envVar.set ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                      <span className="text-success">Set</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-muted-foreground">Not set</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LLM Providers */}
      <div>
        <div className="mb-3 flex items-center gap-2">
          <Cpu className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Supported LLM Providers
          </h2>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {supportedLLMs.map((provider) => (
            <div
              key={provider.provider}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-center gap-2">
                <Server className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-card-foreground">{provider.provider}</h3>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {provider.models.map((model) => (
                  <span
                    key={model}
                    className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                  >
                    {model}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Workspace Config */}
      <div>
        <div className="mb-3 flex items-center gap-2">
          <FolderCog className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Workspace Configuration
          </h2>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Workspace Name
              </label>
              <input
                type="text"
                defaultValue="praisonai-workspace"
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Default LLM
              </label>
              <input
                type="text"
                defaultValue="gpt-4o"
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Memory Provider
              </label>
              <input
                type="text"
                defaultValue="rag"
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Verbose Level
              </label>
              <input
                type="number"
                defaultValue={1}
                min={0}
                max={2}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-lg bg-accent/50 p-3">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div className="text-xs leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Security note:</strong> API keys are stored locally in your{" "}
              <code className="rounded bg-muted px-1 py-0.5 font-mono text-[10px]">.env</code>{" "}
              file and never transmitted to external services. Always use environment variables
              instead of hardcoding secrets.
            </div>
          </div>
        </div>
      </div>

      {/* Docker Setup */}
      <div>
        <div className="mb-3 flex items-center gap-2">
          <Globe className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Deployment
          </h2>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
            PraisonAI supports Docker deployment with services for UI (Chainlit), Chat, API, and standalone Agents.
          </p>
          <div className="grid gap-2 md:grid-cols-2">
            {["UI Service (Port 8082)", "Chat Service (Port 8083)", "API Service (Port 8080)", "Agents Service"].map(
              (service) => (
                <div
                  key={service}
                  className="flex items-center gap-2 rounded-lg bg-muted p-2.5"
                >
                  <Server className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs font-medium text-foreground">{service}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
