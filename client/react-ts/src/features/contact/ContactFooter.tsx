import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CONTACT_INFO = {
  email: "siyabongasamkelociam@gmail.com",
  phoneDisplay: "061 189 2231",
  whatsappUrl: "https://wa.me/SiyabongaMazibuko181?s=t",
  githubUrl: "https://github.com/siyabongasamkelo",
  linkedinUrl: "https://www.linkedin.com/in/siyabonga-mazibuko-458587275",
  location: "KwaZulu-Natal, South Africa (Open to Remote & Relocation)",
};

export function ContactFooter() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null,
  );

  const handleCopy = async (text: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore if clipboard permission is blocked
    }
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-white/10 bg-zinc-950 px-4 pt-24 pb-12 sm:px-6 sm:pt-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Main CTA Card */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-zinc-900/40 p-5 sm:p-12 shadow-2xl">
          <div className="max-w-2xl">
            <Badge
              variant="outline"
              className="mb-4 border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-medium text-amber-300"
            >
              Open for Roles, Consulting &amp; SaaS Builds
            </Badge>

            <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl">
              Need a builder who owns{" "}
              <span className="text-amber-400">
                the whole product lifecycle?
              </span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Whether you&apos;re hiring a full-stack engineer who thinks in
              systems and UX, or launching a product that solves real business
              problems—let&apos;s talk.
            </p>
          </div>

          {/* Direct Contact Actions */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {/* Email Box */}
            <div className="min-w-0 flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-zinc-950/80 p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-400">Email</p>
                  <p className="break-all text-xs font-semibold text-white sm:truncate sm:text-sm">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => handleCopy(CONTACT_INFO.email, "email")}
                className="w-fit shrink-0 rounded-full border border-white/10 bg-white/5 px-3 text-xs text-zinc-200 hover:bg-white/10 hover:text-white"
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="mr-1.5 h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </Button>
            </div>

            {/* Phone / WhatsApp Box */}
            <div className="min-w-0 flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-zinc-950/80 p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-400">
                    Phone / WhatsApp
                  </p>
                  <p className="truncate text-sm font-semibold text-white">
                    {CONTACT_INFO.phoneDisplay}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => handleCopy("0611892231", "phone")}
                className="w-fit shrink-0 rounded-full border border-white/10 bg-white/5 px-3 text-xs text-zinc-200 hover:bg-white/10 hover:text-white"
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="mr-1.5 h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Primary Action Buttons & Social Profiles */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className={cn(
                  buttonVariants(),
                  "h-12 rounded-full bg-amber-500 px-7 text-sm font-semibold text-black hover:bg-amber-400 shadow-lg",
                )}
              >
                <Mail className="mr-2 h-4 w-4" />
                Send an Email
              </a>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-12 rounded-full border-white/20 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/10",
                )}
              >
                <MessageSquare className="mr-2 h-4 w-4 text-amber-400" />
                WhatsApp Me
              </a>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-sm font-medium text-zinc-300 transition-colors hover:text-amber-400"
              >
                GitHub
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </a>
              <span className="text-zinc-700">•</span>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-sm font-medium text-zinc-300 transition-colors hover:text-amber-400"
              >
                LinkedIn
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Location Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 text-xs text-zinc-500 sm:flex-row">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-amber-400" />
            <span>{CONTACT_INFO.location}</span>
          </div>
          <p>
            © {new Date().getFullYear()} Siyabonga Mazibuko · Engineered with
            TypeScript, React, Tailwind CSS &amp; shadcn/ui
          </p>
        </div>
      </div>
    </footer>
  );
}
