import { Menu } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Story", href: "#story" },
  { label: "Projects", href: "#projects" },
  { label: "Architecture", href: "#architecture" },
  { label: "Design", href: "#design" },
];

export function Navbar() {
  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between rounded-full border border-white/20 bg-black/40 pl-6 pr-3 backdrop-blur-md shadow-lg">
        {/* Brand / Name */}
        <a
          href="#"
          className="text-base font-bold tracking-tight text-white sm:text-lg"
        >
          Siyabonga<span className="text-amber-400">.dev</span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/85 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Larger Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className={cn(
              buttonVariants(),
              "h-11 rounded-full bg-amber-500 px-6 text-sm font-semibold text-black hover:bg-amber-400 shadow-md transition-transform hover:scale-[1.02]",
            )}
          >
            Let&apos;s Talk
          </a>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "h-11 w-11 rounded-full text-white hover:bg-white/10",
              )}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="border-white/10 bg-zinc-950/95 text-white backdrop-blur-xl"
            >
              <SheetHeader>
                <SheetTitle className="text-left text-white">
                  Siyabonga<span className="text-amber-400">.dev</span>
                </SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-base font-medium text-white/80 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  className={cn(
                    buttonVariants(),
                    "mt-4 h-12 rounded-full bg-amber-500 text-base font-semibold text-black hover:bg-amber-400",
                  )}
                >
                  Let&apos;s Talk
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
