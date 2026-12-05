import { Eye, Layers, PenTool } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import figmaRozay from "./figmaRozay.png";
import figmaSunlight from "./figma-sunlight.png";
import figmaMasterDrive from "./figma-masterdrive.png";

interface DesignShot {
  title: string;
  category: string;
  description: string;
  image: string;
  highlights: string[];
}

const designShots: DesignShot[] = [
  {
    title: "Master Drive — Learner's EdTech Platform",
    category: "SaaS & EdTech UX",
    description:
      "Clean, high-clarity landing page designed for student drivers—pairing focused typography, overhead visual framing, and an unmistakable primary CTA.",
    image: figmaMasterDrive,
    highlights: ["EdTech UX", "Clear Visual Flow", "Conversion CTA"],
  },
  {
    title: "Sunlight — Split-Canvas Product Hero",
    category: "Consumer Brand Storytelling",
    description:
      "Bold 50/50 split composition balancing value propositions on the left against crisp product photography and heritage storytelling on the right.",
    image: figmaSunlight,
    highlights: ["Split-Grid Balance", "Trust Badges", "Color Contrast"],
  },
  {
    title: "Rozay Sneakers — E-Commerce Concept",
    category: "Editorial Commerce UI",
    description:
      "Editorial streetwear storefront combining diagonal product focus, social proof stacks, and minimal navigation for effortless browsing.",
    image: figmaRozay,
    highlights: ["Visual Hierarchy", "Social Proof", "Clean Layer Tree"],
  },
];

export function DesignShowcaseSection() {
  return (
    <section
      id="design"
      className="relative border-t border-white/10 bg-zinc-950 px-4 py-24 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="max-w-3xl">
          <Badge
            variant="outline"
            className="mb-4 border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-medium text-amber-300"
          >
            <PenTool className="mr-1.5 h-3.5 w-3.5" />
            Figma &amp; UI Craft
          </Badge>

          <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl">
            Not just backend logic.{" "}
            <span className="text-amber-400">
              I design interfaces people love using.
            </span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Every product starts on the Figma canvas—mapping user flows,
            whitespace, and clear visual hierarchy before writing a single line
            of React or TypeScript.
          </p>
        </div>

        {/* 3-Card Figma Shots Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {designShots.map((shot) => (
            <Card
              key={shot.title}
              className="group overflow-hidden border-white/10 bg-zinc-900/60 text-white transition-all hover:border-amber-500/40"
            >
              <div className="relative aspect-video overflow-hidden border-b border-white/10 bg-zinc-900">
                <img
                  src={shot.image}
                  alt={shot.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute top-2.5 right-2.5 rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 text-[10px] font-medium text-amber-300 backdrop-blur-md">
                  <Eye className="mr-1 inline h-3 w-3" />
                  Figma
                </div>
              </div>

              <CardContent className="space-y-3 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                    {shot.category}
                  </span>
                  <Layers className="h-3.5 w-3.5 text-zinc-500" />
                </div>
                <h3 className="text-base font-bold text-white leading-snug">
                  {shot.title}
                </h3>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {shot.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {shot.highlights.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="border border-white/10 bg-white/5 text-[11px] text-zinc-300"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
