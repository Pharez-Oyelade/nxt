import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | NXT",
  description: "Who we are and how we build products that work.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-28 md:mb-36">
        <div className="max-w-4xl">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-fraunces font-semibold tracking-[-0.03em] leading-[1.03] mb-6 text-foreground">
            Who we are.
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
            We are an independent studio partnering with ambitious founders to
            design and engineer digital products that combine strategic clarity
            with dependable execution.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="container mx-auto px-6 mb-28 md:mb-36">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start pt-14 border-t border-border">
          <div className="md:col-span-5 md:sticky md:top-28">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground mb-4">
              <span className="w-2 h-2 rounded-full bg-accent inline-block" />
              <span>Philosophy</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-fraunces font-semibold tracking-[-0.025em] mb-5 leading-[1.08] text-foreground">
              Unglamorous <br className="hidden md:block" /> Confidence.
            </h2>
            <p className="text-base sm:text-lg text-accent font-medium">
              We believe in substance over spectacle.
            </p>
          </div>

          <div className="md:col-span-7 flex flex-col gap-7">
            <p className="text-xl sm:text-2xl text-foreground font-medium leading-snug">
              Great products aren&apos;t built on buzzwords or fleeting trends.
              They are the result of rigorous research, intentional design, and
              rock-solid engineering.
            </p>
            <div className="w-16 h-px bg-border" />
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              We cut through the noise to focus on what actually matters:
              solving real problems for your users and driving measurable growth
              for your business. We don&apos;t just hand off pretty mockups; we
              embed with your team, taking ownership of the entire lifecycle
              from the first wireframe to final deployment.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              When you work with us, you get a partner who is as invested in
              your product&apos;s success as you are. We build the thing, and it
              works.
            </p>
          </div>
        </div>
      </section>

      {/* Meet the Team Section */}
      <section className="container mx-auto px-6 mb-32 md:mb-48">
        <div className="mb-16 md:mb-24 text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-fraunces font-bold mb-6">
            The Team.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
            A tight-knit collective of strategists, designers, and engineers
            dedicated to doing the best work of our lives.
          </p>
        </div>

        {/* Team Grid (Blended editorial founder card style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-12 group">
            <div
              style={{ backgroundColor: "#101412" }}
              className="relative rounded-3xl overflow-hidden border border-border/70 text-[#f3efe7] shadow-[0_24px_60px_-20px_rgba(11,11,12,0.28)] dark:shadow-[0_32px_70px_-16px_rgba(0,0,0,0.85)]"
            >
              {/* Desktop Blended Portrait Layer (Left 54%, dissolves seamlessly rightward) */}
              <div className="hidden lg:block absolute inset-y-0 left-0 w-[54%] overflow-hidden pointer-events-none">
                <Image
                  src="/images/pharez.webp"
                  alt="Pharez Oyelade, Founder and Technical Director at NXT Studio"
                  fill
                  loading="eager"
                  sizes="54vw"
                  quality={85}
                  style={{ objectPosition: "48% 20%" }}
                  className="object-cover saturate-[0.82] contrast-[1.06] group-hover:saturate-100 group-hover:scale-[1.02] transition-all duration-700 ease-out motion-reduce:transition-none"
                />
              </div>

              {/* Seamless Horizontal Dissolve Overlay (Desktop) */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(16,20,18,0.26) 0%, rgba(16,20,18,0.12) 16%, rgba(16,20,18,0.26) 28%, rgba(16,20,18,0.74) 41%, rgba(16,20,18,0.96) 49%, #101412 54%, #101412 100%)",
                }}
                className="hidden lg:block absolute inset-0 pointer-events-none"
              />

              {/* Subtle Top & Bottom Editorial Vignette (Desktop) */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(to top, rgba(16,20,18,0.78) 0%, rgba(16,20,18,0) 36%, rgba(16,20,18,0) 78%, rgba(16,20,18,0.34) 100%)",
                }}
                className="hidden lg:block absolute inset-0 pointer-events-none"
              />

              {/* Mobile Portrait Layer (Top, dissolves seamlessly downward into #101412) */}
              <div className="lg:hidden relative w-full h-[360px] sm:h-[420px] overflow-hidden">
                <Image
                  src="/images/pharez.webp"
                  alt="Pharez Oyelade, Founder and Technical Director at NXT Studio"
                  fill
                  loading="eager"
                  sizes="100vw"
                  quality={85}
                  style={{ objectPosition: "50% 20%" }}
                  className="object-cover saturate-[0.85] contrast-[1.05]"
                />
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(16,20,18,0.06) 0%, rgba(16,20,18,0.22) 50%, rgba(16,20,18,0.86) 82%, #101412 100%)",
                  }}
                  className="absolute inset-0"
                />
              </div>

              {/* Bio Content */}
              <div className="relative z-10 lg:ml-[43%] lg:w-[57%] px-7 pb-9 -mt-12 sm:px-10 sm:pb-10 lg:mt-0 lg:py-14 xl:py-16 lg:pr-14 xl:pr-16 lg:pl-8 flex flex-col justify-between gap-7">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#4eb894]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4eb894]" />
                    <span>Founder &amp; Technical Director</span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-fraunces font-semibold tracking-[-0.025em] leading-[1.08] text-white">
                    Pharez Oyelade
                  </h3>

                  <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-[54ch]">
                    With a deep background in full-stack engineering and product
                    design, Pharez founded NXT to bridge the gap between
                    aesthetic vision and technical reality. He leads the
                    agency&apos;s strategic direction, ensuring that every
                    product shipped not only looks exceptional but performs
                    flawlessly at scale.
                  </p>
                  <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-[54ch]">
                    His philosophy is simple: build interfaces that feel
                    effortless and architecture that never breaks.
                  </p>
                </div>

                {/* Hairline Metadata Strip */}
                <div className="grid grid-cols-2 gap-6 py-4 border-y border-white/12">
                  <div>
                    <p className="text-[11px] font-medium tracking-wider uppercase text-white/45">
                      Focus
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white mt-1">
                      Product Design &amp; Engineering
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium tracking-wider uppercase text-white/45">
                      Location
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white mt-1">
                      Nigeria · Global
                    </p>
                  </div>
                </div>

                {/* Action & Social Row */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/contact"
                    className="group/cta inline-flex items-center gap-2.5 rounded-full bg-accent hover:bg-accent/90 px-6 py-3 text-sm font-medium text-accent-foreground transition-all active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Work with Pharez</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
                  </Link>

                  <div
                    className="flex items-center gap-2"
                    aria-label="Pharez Oyelade social profiles"
                  >
                    <Link
                      href="https://x.com/Pharez_Oye"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Pharez Oyelade on X"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-accent border border-white/15 hover:border-accent backdrop-blur-md text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="w-4 h-4 fill-current"
                      >
                        <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" />
                      </svg>
                    </Link>
                    <Link
                      href="https://www.linkedin.com/in/pharez-oyelade-b90263312"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Pharez Oyelade on LinkedIn"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-accent border border-white/15 hover:border-accent backdrop-blur-md text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <svg
                        viewBox="0 0 32 32"
                        aria-hidden="true"
                        className="w-4 h-4 fill-current"
                      >
                        <path
                          d="M26.111,3H5.889c-1.595,0-2.889,1.293-2.889,2.889V26.111c0,1.595,1.293,2.889,2.889,2.889H26.111c1.595,0,2.889-1.293,2.889-2.889V5.889c0-1.595-1.293-2.889-2.889-2.889ZM10.861,25.389h-3.877V12.87h3.877v12.519Zm-1.957-14.158c-1.267,0-2.293-1.034-2.293-2.31s1.026-2.31,2.293-2.31,2.292,1.034,2.292,2.31-1.026,2.31-2.292,2.31Zm16.485,14.158h-3.858v-6.571c0-1.802-.685-2.809-2.111-2.809-1.551,0-2.362,1.048-2.362,2.809v6.571h-3.718V12.87h3.718v1.686s1.118-2.069,3.775-2.069,4.556,1.621,4.556,4.975v7.926Z"
                          fillRule="evenodd"
                        />
                      </svg>
                    </Link>
                    <Link
                      href="https://github.com/Pharez-Oyelade"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Pharez Oyelade on GitHub"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-accent border border-white/15 hover:border-accent backdrop-blur-md text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="w-4 h-4 fill-current"
                      >
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Obsidian-Forest CTA */}
      <section className="container mx-auto px-6 mt-24 md:mt-32">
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
              Tell us about your product and we&apos;ll respond within 24 hours.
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
