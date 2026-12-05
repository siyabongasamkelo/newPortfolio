import {
  ArrowUpRight,
  Code,
  Database,
  ExternalLink,
  Layers,
  PenTool,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { FlagshipProject } from "./projectsData";

interface FlagshipProjectCardProps {
  project: FlagshipProject;
}

export function FlagshipProjectCard({ project }: FlagshipProjectCardProps) {
  const Icon = project.icon;

  return (
    <Card className="overflow-hidden border-white/10 bg-zinc-900/60 text-white shadow-2xl">
      <CardHeader className="border-b border-white/10 bg-white/[0.02] pb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <CardTitle className="text-xl font-bold text-white sm:text-2xl">
                  {project.name}
                </CardTitle>
                <Badge className="border border-amber-500/30 bg-amber-500/15 text-amber-300 hover:bg-amber-500/20">
                  {project.category}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-zinc-400">{project.tagline}</p>
            </div>
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ size: "sm" }),
                "h-10 rounded-full bg-amber-500 px-5 text-xs font-semibold text-black hover:bg-amber-400",
              )}
            >
              Live Prototype
              <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </a>
          )}
        </div>

        <div className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            The Business &amp; Revenue Reason
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            {project.revenueHook}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            {project.streetProblem}
          </p>
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        <Tabs defaultValue="ux" className="w-full">
          <TabsList className="grid w-full grid-cols-3 border border-white/10 bg-zinc-950/90 p-1">
            <TabsTrigger
              value="ux"
              className="px-1.5 text-[11px] font-medium sm:px-3 sm:text-sm data-[state=active]:bg-amber-500 data-[state=active]:text-black"
            >
              <PenTool className="mr-1.5 hidden h-3.5 w-3.5 sm:inline" />
              UX
            </TabsTrigger>
            <TabsTrigger
              value="arch"
              className="px-1.5 text-[11px] font-medium sm:px-3 sm:text-sm data-[state=active]:bg-amber-500 data-[state=active]:text-black"
            >
              <Layers className="mr-1.5 hidden h-3.5 w-3.5 sm:inline" />
              Architecture
            </TabsTrigger>
            <TabsTrigger
              value="stack"
              className="px-1.5 text-[11px] font-medium sm:px-3 sm:text-sm data-[state=active]:bg-amber-500 data-[state=active]:text-black"
            >
              <Code className="mr-1.5 hidden h-3.5 w-3.5 sm:inline" />
              Stack
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ux" className="mt-5 space-y-3">
            {project.uxDecisions.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-white/10 bg-zinc-950/60 p-4"
              >
                <h4 className="text-sm font-semibold text-amber-300">
                  {item.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="arch" className="mt-5 space-y-3">
            {project.architectureDecisions.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-white/10 bg-zinc-950/60 p-4"
              >
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-amber-400" />
                  <h4 className="text-sm font-semibold text-white">
                    {item.title}
                  </h4>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="stack" className="mt-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200"
                >
                  {tech}
                </Badge>
              ))}
            </div>

            {project.demoCredentials && project.liveUrl && (
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/10 bg-zinc-950/80 p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    Test Prototype Credentials
                  </p>
                  <p className="mt-1 font-mono text-xs text-zinc-300">
                    Email: {project.demoCredentials.email} · Pass:{" "}
                    {project.demoCredentials.password}
                  </p>
                </div>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "rounded-full border-amber-500/40 text-amber-300 hover:bg-amber-500/10",
                  )}
                >
                  Launch App
                  <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
