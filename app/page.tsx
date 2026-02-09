export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          PraisonAI
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Production-ready Multi-AI Agents framework with self-reflection.
          Build, manage, and deploy AI agent workflows with ease.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://docs.praison.ai"
            className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Documentation
          </a>
          <a
            href="https://github.com/MervinPraison/PraisonAI"
            className="inline-flex items-center rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:bg-accent"
          >
            GitHub
          </a>
        </div>
      </div>
    </main>
  )
}
