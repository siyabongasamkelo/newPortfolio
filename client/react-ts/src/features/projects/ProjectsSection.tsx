import { ArrowUpRight, Database, History } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FlagshipProjectCard } from "./FlagshipProjectCard";
import { flagshipProjects, preAiArchive } from "./projectsData";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative border-t border-white/10 bg-zinc-950 px-4 py-24 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="max-w-3xl">
          <Badge
            variant="outline"
            className="mb-4 border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-medium text-amber-300"
          >
            Product Blueprints &amp; Case Studies
          </Badge>

          <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl">
            Software built around{" "}
            <span className="text-amber-400">
              revenue, people, and clean architecture.
            </span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Every product starts on the ground with real people and real
            business economics—then moves through intentional Figma UX and
            decoupled backend engineering.
          </p>
        </div>

        {/* Tier 1: Flagship SaaS Blueprints */}
        <div className="mt-14 space-y-10">
          {flagshipProjects.map((project) => (
            <FlagshipProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Tier 2: Live Pre-AI Portfolio Time Capsule */}
        <div className="mt-20 rounded-2xl border border-white/10 bg-zinc-900/40 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                <History className="h-4 w-4" />
                {preAiArchive.year}
              </div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                {preAiArchive.title}
              </h3>
              <p className="text-sm font-medium text-zinc-300">
                {preAiArchive.subtitle}
              </p>
            </div>

            <a
              href={preAiArchive.archiveUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 shrink-0 rounded-full border-amber-500/40 bg-amber-500/10 px-6 text-sm font-semibold text-amber-300 hover:bg-amber-500 hover:text-black transition-colors",
              )}
            >
              Visit 2022 Pre-AI Portfolio
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-400">
            {preAiArchive.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="border-white/15 bg-black/40 text-xs text-zinc-300"
            >
              <Database className="mr-1.5 h-3.5 w-3.5 text-amber-400" />
              First-Principles Proof
            </Badge>
            {preAiArchive.highlights.map((item) => (
              <Badge
                key={item}
                variant="secondary"
                className="border border-white/10 bg-white/5 text-xs text-zinc-300"
              >
                {item}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
