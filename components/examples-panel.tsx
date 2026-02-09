"use client"

import { useState, useMemo } from "react"
import { cn } from "@/lib/utils"
import { exampleEntries, type ExampleEntry } from "@/lib/workspace-data"
import {
  Search,
  BookOpen,
  ExternalLink,
  Tag,
  Filter,
} from "lucide-react"

const categories = ["All", ...Array.from(new Set(exampleEntries.map((e) => e.category)))]

export function ExamplesPanel() {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")

  const filtered = useMemo(() => {
    return exampleEntries.filter((entry) => {
      const matchesCategory = activeCategory === "All" || entry.category === activeCategory
      const matchesSearch =
        search === "" ||
        entry.name.toLowerCase().includes(search.toLowerCase()) ||
        entry.description.toLowerCase().includes(search.toLowerCase()) ||
        entry.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      return matchesCategory && matchesSearch
    })
  }, [search, activeCategory])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">
          Examples Browser
        </h1>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Explore ready-to-use examples covering agents, workflows, MCP, memory, and more.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search examples..."
            className="w-full rounded-lg border border-input bg-background py-2 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          <Filter className="h-4 w-4 shrink-0 text-muted-foreground" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs text-muted-foreground">
        Showing {filtered.length} of {exampleEntries.length} examples
      </p>

      {/* Example Grid */}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((entry) => (
          <ExampleCard key={entry.id} entry={entry} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex h-32 items-center justify-center rounded-xl border border-border bg-card">
          <p className="text-sm text-muted-foreground">No examples match your search.</p>
        </div>
      )}
    </div>
  )
}

function ExampleCard({ entry }: { entry: ExampleEntry }) {
  return (
    <div className="group flex flex-col justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold text-card-foreground">{entry.name}</h3>
          </div>
          <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            {entry.category}
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {entry.description}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1 rounded bg-accent/50 px-1.5 py-0.5 text-[10px] text-accent-foreground"
            >
              <Tag className="h-2.5 w-2.5" />
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
        <ExternalLink className="h-3 w-3" />
        <span className="truncate font-mono">{entry.path}</span>
      </div>
    </div>
  )
}
