import { Cpu, Gauge, Layers, Rocket } from "lucide-react";

export interface PhilosophyPillar {
  title: string;
  badge: string;
  description: string;
  tools: string[];
  icon: React.ComponentType<{ className?: string }>;
}

export const philosophyPillars: PhilosophyPillar[] = [
  {
    title: "Speed to Market First (Modular Monolith)",
    badge: "Day 1 Reality",
    description:
      "I learned the hard way—editing 10 files just to save one record burns momentum. For MVPs like AmehloQueue, I start with a clean, feature-folder monolith so I can validate with real users fast before introducing heavy adapters.",
    tools: ["Modular Monolith", "Feature Folders", "Rapid Validation"],
    icon: Rocket,
  },
  {
    title: "Stand on Proven Giants",
    badge: "Zero Reinventing",
    description:
      "Instead of wasting weeks hand-rolling auth or fighting custom CSS, I compose proven tools—using Clerk for identity, Tailwind CSS + shadcn/ui for accessible interfaces, and TypeScript for end-to-end safety.",
    tools: ["Clerk Auth", "Tailwind CSS", "shadcn/ui", "TypeScript"],
    icon: Layers,
  },
  {
    title: "Scale-Ready Under the Hood",
    badge: "When Traction Hits",
    description:
      "Starting simple doesn't mean sloppy. I design clean service boundaries, targeted database indexes, and non-blocking Node.js async flows so adding Redis caching, message queues, or dedicated repositories later takes minimal refactoring.",
    tools: [
      "DB Indexing",
      "Node.js Event Loop",
      "Caching & Queues",
      "Clean Boundaries",
    ],
    icon: Cpu,
  },
  {
    title: "Human-First UX & Edge-Case Defense",
    badge: "Product Empathy",
    description:
      "Not every user speaks 'tech.' I design intuitive flows in Figma for everyday business owners while enforcing strict server-side input validation and edge-case protection so bad data never corrupts operations.",
    tools: ["Figma UX", "Input Validation", "Edge-Case Guardrails"],
    icon: Gauge,
  },
];

export const stageComparison = {
  mvp: {
    label: "Stage 1 · Ship & Validate (Day 1)",
    subtitle: "Fast iteration without 10-file boilerplate fatigue",
    tree: `src/
├── features/
│   ├── users/      # controller, routes, service
│   └── queues/     # controller, routes, service
├── models/         # clean Mongoose schemas & indexes
└── middleware/     # Clerk auth & strict validation`,
    note: "Clean separation by domain folder—fast to read, easy to debug, and zero premature abstraction.",
  },
  scale: {
    label: "Stage 2 · Scale & Decouple (Proven Traction)",
    subtitle: "Unlocked only after real users approve the product",
    tree: `src/
├── modules/
│   └── queues/
│       ├── domain/        # core business rules
│       ├── repositories/  # decoupled DB adapters
│       ├── workers/       # background queues & jobs
│       └── cache/         # Redis hot-path caching`,
    note: "Dedicated repositories, hexagonal adapters, worker threads, and caching introduced strictly where bottlenecks appear.",
  },
};
