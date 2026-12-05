import { FolderTree } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { philosophyPillars, stageComparison } from "./architectureData";

export function ArchitectureSection() {
  return (
    <section
      id="architecture"
      className="relative border-t border-white/10 bg-zinc-950 px-4 py-24 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="max-w-3xl">
          <Badge
            variant="outline"
            className="mb-4 border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-medium text-amber-300"
          >
            Engineering &amp; UX Philosophy
          </Badge>

          <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl">
            Ship fast on day one.{" "}
            <span className="text-amber-400">
              Decouple and scale when users validate.
            </span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Premature over-engineering kills momentum. After burning out on
            10-file boilerplate in early builds, I adopted a pragmatic rule:
            start with a clean modular monolith and battle-tested tools, then
            unlock repositories, caching, and queues once real traction demands
            it.
          </p>
        </div>

        {/* 4 Engineering & Product Pillars */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {philosophyPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card
                key={pillar.title}
                className="border-white/10 bg-zinc-900/60 text-white transition-colors hover:border-amber-500/40"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      {pillar.badge}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-amber-300">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <CardTitle className="mt-3 text-xl font-bold text-white">
                    {pillar.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {pillar.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {pillar.tools.map((tool) => (
                      <Badge
                        key={tool}
                        variant="secondary"
                        className="border border-white/10 bg-white/5 text-xs text-zinc-300"
                      >
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Stage 1 vs Stage 2 Architecture Evolution */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-zinc-900/40 p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
            <FolderTree className="h-4 w-4" />
            Pragmatic Folder Evolution
          </div>
          <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
            How My Backend Grows With Product Traction
          </h3>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[stageComparison.mvp, stageComparison.scale].map((stage) => (
              <div
                key={stage.label}
                className="min-w-0 flex flex-col justify-between rounded-xl border border-white/10 bg-zinc-950/80 p-5"
              >
                <div className="min-w-0">
                  <h4 className="text-base font-bold text-white">
                    {stage.label}
                  </h4>
                  <p className="mt-1 text-xs text-zinc-400">{stage.subtitle}</p>
                  <pre className="mt-4 w-full max-w-full overflow-x-auto rounded-lg border border-white/10 bg-black/60 p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-amber-300">
                    {stage.tree}
                  </pre>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-zinc-400">
                  {stage.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
