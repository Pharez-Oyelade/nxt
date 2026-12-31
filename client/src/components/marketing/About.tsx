import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

export default function About() {
  return (
    <section id="about" className="w-full py-24 md:py-32">
      <div className="container mx-auto px-6 flex flex-col gap-10 md:flex-row justify-between items-start">
        <div className="flex items-center gap-2.5 text-base md:text-xl font-bold shrink-0">
          <span className="w-2 h-2 rounded-full bg-accent inline-block" />
          <span>What&apos;s NXT</span>
        </div>

        <div className="w-full md:w-[56%] lg:w-[52%]">
          <ScrollReveal
            highlightColor={null}
            mode="scrub"
            splitBy="words"
            effect="fade"
            stagger={0.05}
            duration={0.8}
            smoothing={0}
            baseOpacity={0.1}
            baseRotation={3}
            baseOffset={0}
            enableBlur={true}
            blurStrength={4}
            rotationEnd="bottom 60%"
            wordAnimationEnd="bottom 60%"
            containerClassName="my-0 pb-10"
            textClassName="text-left md:text-right text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.35] font-semibold tracking-[-0.02em] text-foreground"
          >
            A brand and digital product studio in Nigeria. We build brands and
            digital products that look good and work; handling strategy,
            identity and engineering.
          </ScrollReveal>

          <div className="flex justify-start md:justify-end">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 rounded-full text-accent-foreground font-medium text-base group active:scale-[0.98] hover:bg-accent/90 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              About NXT
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
