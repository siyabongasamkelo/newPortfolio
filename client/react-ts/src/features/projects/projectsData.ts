import { MapPinCheck, TrendingUp } from "lucide-react";

export interface DecisionItem {
  title: string;
  detail: string;
}

export interface FlagshipProject {
  id: string;
  name: string;
  tagline: string;
  category: string;
  revenueHook: string;
  streetProblem: string;
  uxDecisions: DecisionItem[];
  architectureDecisions: DecisionItem[];
  stack: string[];
  liveUrl?: string;
  demoCredentials?: {
    email: string;
    password: string;
  };
  icon: React.ComponentType<{ className?: string }>;
}

export interface LegacyProject {
  year: string;
  title: string;
  summary: string;
  fundamentals: string[];
}

export const flagshipProjects: FlagshipProject[] = [
  {
    id: "amehlo-queue",
    name: "AmehloQueue (Amehlo Enkosi)",
    tagline: "Multi-Branch Queue Intelligence & Revenue Protection SaaS",
    category: "Operations & B2B SaaS",
    revenueHook:
      "Prevents up to R9,000+ in monthly revenue leakage per branch by replacing blind paper notebooks with live operational visibility.",
    streetProblem:
      "Over 80% of local driving schools run multi-branch operations on WhatsApp and paper notebooks. Owners are sailing blind—unable to tell how many students are waiting, which instructor worked hardest, or where cash is leaking.",
    uxDecisions: [
      {
        title: "3-Tap Owner Clarity",
        detail:
          "Designed in Figma for busy, non-technical owners—surfacing live queues, wait times, and daily revenue within 3 taps on mobile.",
      },
      {
        title: "Admin-Controlled Onboarding & QR Flow",
        detail:
          "Removed messy public sign-up pages so branch admins control student accounts while students check in effortlessly.",
      },
      {
        title: "Cash-First Ground Reality",
        detail:
          "Built priority queue workflows around how local branches actually collect cash instead of rigid card-only paywalls.",
      },
    ],
    architectureDecisions: [
      {
        title: "Decoupled Repository Pattern",
        detail:
          "Controllers never query MongoDB directly. Business logic sits in isolated service and repository layers so changing one feature never breaks another.",
      },
      {
        title: "Strict State & Input Validation",
        detail:
          "Guarded active queue tickets vs. completion audit logs with strict edge-case checks to prevent duplicate check-ins.",
      },
      {
        title: "Multi-Branch Indexing & Async Speed",
        detail:
          "Structured branch-scoped database indexes and non-blocking Node.js workflows for fast lookups across branches.",
      },
    ],
    stack: [
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Figma UX",
    ],
    liveUrl: "https://amehlo-queue.netlify.app",
    demoCredentials: {
      email: "siyabonga@gmail.com",
      password: "12345678",
    },
    icon: TrendingUp,
  },
  {
    id: "shift-verify",
    name: "ShiftVerify",
    tagline: "Geo-Verified Outside Worker Attendance & Accountability",
    category: "Field Workforce SaaS",
    revenueHook:
      "Eliminates ghost shifts and manual timesheet disputes for field teams without expensive biometric hardware.",
    streetProblem:
      "Businesses with outside workers suffer payroll leakage and attendance disputes because supervisors cannot verify when staff actually arrive on-site.",
    uxDecisions: [
      {
        title: "Zero-Training Worker Check-In",
        detail:
          "High-contrast, single-action mobile clock-in interface built for workers on the move with varying tech literacy.",
      },
      {
        title: "Supervisor Exception Feed",
        detail:
          "Highlights late arrivals, boundary mismatches, and active shifts upfront instead of forcing managers to audit raw logs.",
      },
    ],
    architectureDecisions: [
      {
        title: "Feature-Driven Modular Boundaries",
        detail:
          "Organized by domain features (attendance, verification, reporting) so each module scales and tests independently.",
      },
      {
        title: "Geolocation & Timestamp Integrity",
        detail:
          "Enforced server-side coordinate validation and tamper-resistant shift transitions to prevent spoofed clock-outs.",
      },
    ],
    stack: [
      "TypeScript",
      "React",
      "shadcn/ui",
      "Node.js",
      "Express",
      "MongoDB",
      "Geolocation API",
    ],
    liveUrl: "https://shiftverify.netlify.app",
    demoCredentials: {
      email: "s.sfiso@unitedtrolley.co.za",
      password: "sfisontuli-12345678",
    },
    icon: MapPinCheck,
  },
];

export interface PreAiArchive {
  year: string;
  title: string;
  subtitle: string;
  summary: string;
  archiveUrl: string;
  highlights: string[];
}

export const preAiArchive: PreAiArchive = {
  year: "2022 – 2024 · Pre-AI Time Capsule",
  title: "Original Hand-Coded Portfolio & Early MERN Builds",
  subtitle:
    "100% written line-by-line before ChatGPT and AI assistants existed",
  summary:
    "Explore my original portfolio site—built entirely from scratch along with my earliest full-stack MERN projects. Every component, Express route, JWT auth flow, and CSS layout was hand-written by reading docs and debugging stack traces manually.",
  archiveUrl: "https://siyabonga-mazibukoold.netlify.app",
  highlights: [
    "Zero AI Boilerplate",
    "Hand-Coded MERN Stack",
    "Manual JWT & REST APIs",
    "Raw CSS & State Logic",
  ],
};
