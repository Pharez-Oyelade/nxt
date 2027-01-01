import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroShowcase from "./HeroShowcase";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full pt-24 sm:pt-28 md:pt-36 lg:pt-40 pb-8 md:pb-8 flex flex-col justify-center md:justify-between overflow-hidden bg-background"
    >
      {/* ── Centered Top Hero Copy & CTAs ── */}
      <div className="container mx-auto px-6 text-center relative z-10 shrink-0">
        <h1 className="font-fraunces font-semibold text-foreground tracking-[-0.03em] leading-[1.05] text-5xl sm:text-6xl lg:text-[4rem] xl:text-[4.25rem]">
          We build the brands <br className="hidden sm:block" /> we design.
        </h1>
        <p className="mt-3.5 md:mt-4 text-sm sm:text-base md:text-lg max-w-[520px] mx-auto text-muted-foreground leading-relaxed">
          NXT is a digital agency creating bold identities, digital experiences,
          and lasting impact.
        </p>

        {/* Centered Action Buttons */}
        <div className="mt-5 md:mt-6 flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 w-full">
          <Link
            href="/work"
            className="inline-flex items-center justify-center bg-accent px-5 py-2.5 sm:px-8 sm:py-3.5 text-accent-foreground rounded-full font-medium text-sm sm:text-base gap-1.5 sm:gap-2 border-2 border-accent hover:bg-accent/90 hover:border-accent/90 active:scale-[0.98] transition-all group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            See Work
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center text-center bg-transparent px-5 py-2.5 sm:px-8 sm:py-3.5 text-foreground border-2 border-border hover:border-accent hover:text-accent rounded-full font-medium text-sm sm:text-base active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            View Services
          </Link>
        </div>
      </div>

      {/* ── Horizontal Slide Showcase ── */}
      <HeroShowcase />
    </section>
  );
}
