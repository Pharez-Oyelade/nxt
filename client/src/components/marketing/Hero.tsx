import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-svh pt-20 md:pt-32 pb-4 md:pb-8 flex flex-col m-auto overflow-hidden bg-sidebar"
    >
      {/* ── Top Text ── */}
      <div className="mt-10 space-y-2 md:space-y-4 px-4 z-10 relative text-center shrink-0">
        <h1 className="leading-tighter md:leading-tight text-6xl lg:text-7xl font-fraunces font-semibold text-foreground">
          We build the brands <br className="hidden sm:block" /> We design.
        </h1>
        <p className="text-sm md:text-lg max-w-[500px] w-full mx-auto text-center text-muted-foreground mt-2 md:mt-4">
          A digital agency creating bold identities, digital experiences and
          lasting impact
        </p>
      </div>

      {/* ── Image & Cards Section (Dynamically scales to fit remaining height) ── */}
      <div className="relative w-[75%] md:w-full max-w-5xl mx-auto md:px-12 mt-4 md:mt-10 flex-1 min-h-0 flex items-center group justify-center">
        {/* The Image Container */}
        <div className="relative w-full h-full max-h-[320px] sm:max-h-[380px] md:max-h-none bg-secondary rounded-tr-[3rem] md:rounded-tr-[8rem] rounded-bl-[3rem] md:rounded-bl-[8rem] rounded-tl-[1rem] md:rounded-tl-[2rem] rounded-br-[1rem] md:rounded-br-[2rem] overflow-hidden shadow-2xl group cursor-pointer">
          <Image
            src="/images/services/design_bg_1786802123606.jpg"
            alt="Hero Image"
            fill
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            priority
          />
        </div>

        {/* ── Overlapping Cards ── */}

        {/* 1. Top-Left Card */}
        <div className="absolute top-14 md:top-12 -left-10 md:left-2 xl:-left-16 bg-foreground text-background p-4 md:p-6 rounded-[1.2rem] md:rounded-[1.5rem] w-40 md:w-56 shadow-2xl z-10 animate-in fade-in slide-in-from-left-4 duration-700 delay-200 group-hover:-translate-y-2">
          <h3 className="text-3xl md:text-4xl font-bold mb-1 md:mb-2">100%</h3>
          <p className="text-[11px] md:text-sm text-background/80 leading-snug md:leading-relaxed">
            Built in-house
          </p>
        </div>

        {/* 2. Bottom-Right Card */}
        <div className="absolute bottom-14 md:bottom-12 -right-10 md:right-2 xl:-right-16 bg-background text-foreground p-3 md:p-5 rounded-[1.2rem] md:rounded-[1.5rem] w-36 md:w-48 shadow-2xl border border-border/50 flex flex-col gap-1.5 md:gap-3 z-10 animate-in fade-in slide-in-from-right-4 duration-700 delay-300 group-hover:translate-y-2">
          <h3 className="text-xl md:text-3xl font-bold">1:1</h3>
          <p className="text-[10px] md:text-sm text-muted-foreground leading-snug md:leading-relaxed">
            Access to the team
          </p>
        </div>
      </div>

      {/* ── Bottom Buttons ── */}
      <div className="mt-4 md:mt-8 px-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 w-full shrink-0">
        <Link
          href="/work"
          className="w-full sm:w-auto justify-center bg-accent px-8 py-3 md:py-4 text-white rounded-full font-medium text-base md:text-lg flex items-center gap-2 border-2 border-accent hover:bg-accent/90 hover:border-accent/90 active:scale-95 transition-all group"
        >
          See Work
          <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
        </Link>
        <Link
          href="/contact"
          className="w-full sm:w-auto justify-center text-center bg-transparent px-8 py-3 md:py-4 text-primary border-2 border-accent rounded-full font-medium text-base md:text-lg active:scale-95 transition-all hover:bg-accent/5"
        >
          Let's talk
        </Link>
      </div>
    </section>
  );
}
