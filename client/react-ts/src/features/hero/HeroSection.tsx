import { ArrowRight, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import heroSunrise from "@/assets/hero-sunrise.png";

export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-start pt-24 sm:pt-28">
      {/* Full-Bleed Artwork Layer */}
      <img
        src={heroSunrise}
        alt="From trolley porter to full-stack software architect at sunrise"
        className="absolute inset-0 h-full w-full object-cover object-bottom sm:object-center select-none"
      />

      {/* Subtle top-only scrim so white text pops in the sky */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-transparent pointer-events-none"
      />

      {/* Bottom edge fade for smooth transition into the next section */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none"
      />

      {/* Compact Two-Line Hero Content positioned in the open sky */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Badge
          variant="outline"
          className="mb-4 border-white/25 bg-black/35 px-3.5 py-1 text-xs font-medium text-amber-300 backdrop-blur-md"
        >
          Full-Stack Product Engineer &amp; Systems Architect
        </Badge>

        {/* Crisp Two-Line Headline */}
        <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-md sm:text-5xl md:text-6xl leading-[1.12]">
          Built from the ground up.
          <span className="block text-amber-300">
            Engineered for the real world.
          </span>
        </h1>

        {/* Properly Aligned Action Buttons */}
        {/* Larger, High-Presence Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className={cn(
              buttonVariants(),
              "h-13 rounded-full bg-amber-500 px-8 text-base font-semibold text-black hover:bg-amber-400 shadow-xl transition-transform hover:scale-[1.02]",
            )}
          >
            Explore My Builds
            <ArrowRight className="ml-2.5 h-5 w-5" />
          </a>

          <a
            href="#story"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-13 rounded-full border-white/35 bg-black/40 px-8 text-base font-semibold text-white backdrop-blur-md hover:bg-white/15 hover:text-white transition-transform hover:scale-[1.02]",
            )}
          >
            <Layers className="mr-2.5 h-5 w-5 text-amber-300" />
            My Story
          </a>
        </div>
      </div>
    </section>
  );
}
