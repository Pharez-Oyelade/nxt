import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden px-6 py-24">
      <div className="relative z-10 flex flex-col items-center text-center max-w-xl">
        <h1
          style={{ fontSize: "clamp(6.5rem, 18vw, 13rem)", lineHeight: 0.95 }}
          className="font-fraunces font-semibold tracking-tight text-foreground mb-4 select-none"
        >
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-fraunces font-semibold tracking-[-0.02em] text-foreground mb-4">
          Looks like you&apos;ve wandered off.
        </h2>

        <p className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto mb-10 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist, has been moved,
          or is temporarily unavailable.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium text-base transition-all active:scale-[0.98] shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Return Home</span>
          </Link>

          <Link
            href="/work"
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-border hover:border-accent hover:text-accent text-foreground font-medium text-base transition-colors"
          >
            <span>Explore Work</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </main>
  );
}
