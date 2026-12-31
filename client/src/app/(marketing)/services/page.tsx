import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | NXT",
  description: "Strategy, Identity, Design, and Engineering services.",
};

const METHODOLOGY_STEPS = [
  {
    number: "1",
    title: "Discovery",
    description:
      "Uncovering the truth about your audience, market, and business goals to set a solid foundation.",
  },
  {
    number: "2",
    title: "Strategy & Craft",
    description:
      "Mapping the positioning, visual language, and interface architecture needed to stand apart.",
  },
  {
    number: "3",
    title: "Execution",
    description:
      "Shipping fast, accessible design and full-stack engineering built to scale cleanly.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-24 bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-24 md:mb-32">
        <div className="max-w-4xl">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-fraunces font-semibold tracking-[-0.03em] leading-[1.03] mb-6 text-foreground">
            What we do.
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
            We partner with founders and teams to build products combining
            strategic clarity, sharp identity systems, and dependable
            engineering.
          </p>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="container mx-auto px-6 flex flex-col gap-24 md:gap-36">
        {servicesData.map((service, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={service.slug}
              className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 lg:gap-16 xl:gap-20 items-center`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2 group">
                <Link
                  href={`/services/${service.slug}`}
                  className="block relative aspect-[4/3] rounded-3xl overflow-hidden border border-border/70 bg-[#101412] shadow-[0_20px_50px_-20px_rgba(11,11,12,0.18)] dark:shadow-[0_28px_60px_-18px_rgba(0,0,0,0.7)]"
                >
                  <Image
                    src={service.heroImage}
                    alt={`${service.name} editorial studio photography`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    quality={84}
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out motion-reduce:transition-none"
                  />
                </Link>
              </div>

              {/* Text Side */}
              <div className="w-full lg:w-1/2 flex flex-col items-start">
                <h2 className="text-4xl sm:text-5xl font-fraunces font-semibold tracking-[-0.025em] mb-3 text-foreground">
                  {service.name}
                </h2>
                <h3 className="text-lg sm:text-xl text-foreground font-medium mb-4 leading-snug">
                  {service.subtitle}
                </h3>
                <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed">
                  {service.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-9 w-full">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2.5 text-sm text-foreground/85"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/services/${service.slug}`}
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium text-sm sm:text-base transition-all active:scale-[0.98]"
                >
                  <span>Explore {service.name}</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          );
        })}
      </section>

      {/* Methodology Section */}
      <section className="container mx-auto px-6 mt-28 md:mt-36">
        <div className="bg-sidebar rounded-3xl p-8 sm:p-12 lg:p-16 border border-border">
          <div className="max-w-2xl mb-14 md:mb-16">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground mb-3">
              <span className="w-2 h-2 rounded-full bg-accent inline-block" />
              <span>Methodology</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-fraunces font-semibold tracking-[-0.025em] mb-4 text-foreground">
              Built for impact.
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              We don&apos;t just hand off assets — we embed with your team to
              understand your market and ship work that lasts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {METHODOLOGY_STEPS.map((step) => (
              <div
                key={step.number}
                className="flex flex-col items-start gap-4"
              >
                <div className="w-14 h-14 rounded-full bg-background border border-border flex items-center justify-center shadow-sm mb-1">
                  <span className="text-xl font-fraunces font-semibold text-accent">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-2xl font-fraunces font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Obsidian-Forest CTA */}
      <section className="container mx-auto px-6 mt-20 md:mt-24">
        <div
          style={{ backgroundColor: "#101412" }}
          className="rounded-3xl border border-border/70 p-6 sm:p-12 lg:p-16 text-[#f3efe7] flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="max-w-xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#4eb894]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4eb894]" />
              <span>Start a Project</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-fraunces font-semibold tracking-[-0.025em] leading-[1.08] text-white">
              Ready to build?
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              Tell us about your product and we&apos;ll get back within 24
              hours.
            </p>
          </div>

          <Link
            href="/contact"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium text-sm sm:text-base text-center transition-all active:scale-[0.98] shrink-0"
          >
            <span>Let&apos;s talk about your project</span>
            <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
