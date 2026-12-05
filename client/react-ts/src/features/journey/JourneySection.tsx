import { Code2, Cpu, Lightbulb, ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Milestone {
  period: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const milestones: Milestone[] = [
  {
    period: "Age 14 · Mandeni",
    title: "Problem-Solver Before Code",
    subtitle: "One laptop, night-data bundles, and zero excuses",
    description:
      "Growing up in Mandeni—an industrial town defined by factory shifts, street hustle, and zero local tech scene—my friends and I didn't have mentors or capital. Armed with a single laptop and 1GB night-data bundles bought with saved lunch money, we obsessed over solving everyday problems to change our reality.",
    tags: ["Mandeni Roots", "First Principles", "Self-Taught Grit"],
    icon: Lightbulb,
  },
  {
    period: "2019 – 2021 · Umfolozi TVET",
    title: "Top of Class in Programming",
    subtitle: "Turning raw curiosity into computer science fundamentals",
    description:
      "Enrolling in IT & Computer Science at Umfolozi TVET College was the first time school felt alive. Mastering Visual Basic, SQL, and core algorithms, I finished as the top programming student in my college—proving that hunger beats head starts.",
    tags: ["Computer Science", "SQL & Databases", "Top Programmer"],
    icon: Code2,
  },
  {
    period: "2022 – Present · Full-Stack & UX",
    title: "From Idea to Decoupled Architecture",
    subtitle: "Bridging human-centered Figma UX with scalable backends",
    description:
      "I pushed beyond college tools into the modern JavaScript/TypeScript ecosystem—mastering Node.js, React, MongoDB, Google UX/UI principles, and decoupled repository architectures. I learned how to ship fast first, then scale cleanly with indexing, caching, and async patterns.",
    tags: ["TypeScript & Node.js", "Clean Architecture", "Figma & UX"],
    icon: Cpu,
  },
  {
    period: "September 2025 · In the Trenches",
    title: "Pushing Trolleys, Building Systems",
    subtitle: "Zero ego, real-world operations, and live software",
    description:
      "In September 2025, I took a job pushing trolleys—working shoulder-to-shoulder with everyday people in fast-paced physical operations. Seeing how real businesses lose money to manual blind spots directly inspired products like AmehloQueue and ShiftVerify, built for users who don't speak 'tech.'",
    tags: ["Real-World UX", "AmehloQueue", "ShiftVerify"],
    icon: ShoppingCart,
  },
];

export function JourneySection() {
  return (
    <section
      id="story"
      className="relative bg-zinc-950 py-24 sm:py-32 px-4 sm:px-6 border-t border-white/10"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header & Core Thesis */}
        <div className="max-w-3xl">
          <Badge
            variant="outline"
            className="mb-4 border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-medium text-amber-300"
          >
            The Origin Story
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.15]">
            A problem solver who{" "}
            <span className="text-amber-400">happens to know how to code.</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Before I ever wrote a line of production code, I was a 14-year-old
            in Mandeni trying to figure out how to build solutions that create
            real value. Code simply became the tool that let me build without
            waiting for permission.
          </p>
        </div>

        {/* 4-Chapter Milestone Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {milestones.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="group relative border-white/10 bg-zinc-900/60 text-white transition-all duration-300 hover:border-amber-500/40 hover:bg-zinc-900/90"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      {item.period}
                    </span>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-amber-300 transition-colors group-hover:border-amber-500/40 group-hover:bg-amber-500/15">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <CardTitle className="mt-3 text-xl font-bold text-white">
                    {item.title}
                  </CardTitle>
                  <p className="text-sm font-medium text-zinc-400">
                    {item.subtitle}
                  </p>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="border border-white/10 bg-white/5 text-xs font-normal text-zinc-300"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
