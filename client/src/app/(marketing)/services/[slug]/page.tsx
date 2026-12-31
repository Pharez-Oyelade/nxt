"use client";

import { useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { servicesData } from "@/data/services";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ServicePage() {
  const params = useParams();
  const slug = params?.slug as string;
  const serviceIndex = servicesData.findIndex((s) => s.slug === slug);
  const service = serviceIndex >= 0 ? servicesData[serviceIndex] : undefined;
  const nextService =
    serviceIndex >= 0
      ? servicesData[(serviceIndex + 1) % servicesData.length]
      : undefined;

  const containerRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!service) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (heroImageRef.current) {
        gsap.to(heroImageRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: heroImageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (processRef.current) {
        const steps = processRef.current.querySelectorAll(".process-step");
        gsap.fromTo(
          steps,
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.18,
            ease: "power3.out",
            scrollTrigger: {
              trigger: processRef.current,
              start: "top 75%",
            },
          },
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [service]);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="text-4xl font-fraunces font-semibold text-foreground">
          Service Not Found
        </h1>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-accent hover:underline font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Services
        </Link>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-background overflow-hidden relative"
    >
      {/* ── Editorial Hero Header ── */}
      <section className="pt-32 md:pt-40 pb-14 md:pb-20">
        <div className="container mx-auto px-6">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              {/* <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground mb-4">
                <span className="w-2 h-2 rounded-full bg-accent inline-block" />
                <span>Discipline</span>
              </div> */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-fraunces font-semibold leading-[1.02] tracking-[-0.03em] text-foreground">
                {service.name}
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-xl sm:text-2xl text-foreground font-medium leading-snug">
                {service.subtitle}
              </p>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Framed Editorial Banner ── */}
      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-6">
          <div className="relative w-full aspect-[16/10] md:aspect-[21/9] rounded-3xl overflow-hidden border border-border/70 bg-[#101412] shadow-[0_24px_60px_-20px_rgba(11,11,12,0.2)] dark:shadow-[0_32px_70px_-16px_rgba(0,0,0,0.75)]">
            <div
              ref={heroImageRef}
              style={{ top: "-10%", height: "120%" }}
              className="absolute inset-x-0 w-full will-change-transform"
            >
              <Image
                src={service.heroImage}
                alt={`${service.name} editorial studio photography`}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                quality={85}
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Capabilities ── */}
      <section className="py-20 md:py-28 border-t border-border/60">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-14">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground mb-3">
                <span className="w-2 h-2 rounded-full bg-accent inline-block" />
                <span>Capabilities</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-fraunces font-semibold tracking-[-0.025em] leading-[1.08] text-foreground">
                What&apos;s included in {service.name.toLowerCase()}.
              </h2>
            </div>

            <p className="lg:col-span-7 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-[56ch] lg:pt-8">
              Every engagement is tailored to your product stage, combining deep
              craft across these core deliverables without unnecessary agency
              overhead.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {service.capabilities.map((cap) => (
              <div
                key={cap}
                className="group p-6 sm:p-8 rounded-2xl bg-muted/60 border border-border hover:border-accent/50 transition-colors duration-300 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-accent shrink-0"
                  />
                  <h3 className="text-lg sm:text-xl font-medium text-foreground group-hover:text-accent transition-colors leading-snug">
                    {cap}
                  </h3>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground/60 group-hover:text-accent transition-colors shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── The Process (Overlapping Fraunces numerals + GSAP scroll slide-in) ── */}
      <section
        ref={processRef}
        className="py-24 md:py-36 bg-sidebar/40 border-y border-border/60 relative"
      >
        <div className="container mx-auto px-6">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-fraunces font-semibold tracking-tight leading-[1.06] text-foreground mb-20 md:mb-24">
            The Process
          </h2>

          <div className="space-y-14 md:space-y-0 md:grid md:grid-cols-3 md:gap-12 relative">
            {service.process.map((step, index) => (
              <div key={step.title} className="process-step relative group">
                <div
                  aria-hidden="true"
                  style={{
                    fontSize: "clamp(7rem, 11vw, 10.5rem)",
                    lineHeight: 0.9,
                  }}
                  className="font-fraunces font-bold text-foreground/10 group-hover:text-accent/15 transition-colors duration-500 absolute -top-6 md:-top-10 -left-1 z-0 pointer-events-none select-none"
                >
                  0{index + 1}
                </div>

                <div className="relative z-10 pt-16 md:pt-24">
                  <h3 className="text-2xl sm:text-3xl font-sans font-semibold tracking-tight mb-4 text-foreground group-hover:text-accent transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dark Obsidian-Forest CTA + Next Discipline ── */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-6">
          <div
            style={{ backgroundColor: "#101412" }}
            className="rounded-3xl border border-border/70 p-8 sm:p-12 lg:p-16 text-[#f3efe7] flex flex-col lg:flex-row lg:items-end justify-between gap-10"
          >
            <div className="max-w-xl space-y-4">
              {/* <div className="flex items-center gap-2 text-xs font-semibold text-[#4eb894]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4eb894]" />
                <span>Start a Project</span>
              </div> */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-fraunces font-semibold tracking-[-0.025em] leading-[1.08] text-white">
                Ready to start your {service.name.toLowerCase()} project?
              </h2>
              <p className="text-base text-white/75 leading-relaxed">
                Tell us what you&apos;re building and we&apos;ll respond within
                24 hours with clear next steps.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-accent hover:bg-accent/90 px-7 py-3.5 text-sm sm:text-base font-medium text-accent-foreground transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>Get in touch</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              {nextService && (
                <Link
                  href={`/services/${nextService.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-md px-6 py-3.5 text-sm sm:text-base font-medium text-white transition-colors cursor-pointer"
                >
                  <span>Next: {nextService.name}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
