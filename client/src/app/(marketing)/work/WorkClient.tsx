"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useGetCaseStudies } from "@/hooks/useCaseStudies";

export default function WorkClient() {
  const { data: caseStudies, isLoading } = useGetCaseStudies(
    undefined,
    undefined,
    "published",
  );

  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-24 bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-16 md:mb-24">
        <div className="max-w-4xl">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-fraunces font-semibold tracking-[-0.03em] leading-[1.03] mb-6 text-foreground">
            Our Work.
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
            Projects where we&apos;ve turned complex problems into clear
            identities and high-performing digital products.
          </p>
        </div>
      </section>

      {/* Grid Section */}
      <section className="container mx-auto px-6">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse flex flex-col gap-5">
                <div className="w-full aspect-[16/10] bg-muted rounded-3xl border border-border/60" />
                <div className="space-y-2.5">
                  <div className="h-7 bg-muted rounded-lg w-2/3" />
                  <div className="h-4 bg-muted rounded-lg w-full" />
                  <div className="h-4 bg-muted rounded-lg w-4/5" />
                </div>
              </div>
            ))}
          </div>
        ) : caseStudies && caseStudies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {caseStudies.map((work: any) => (
              <Link
                href={`/case-studies/${work.slug}`}
                key={work._id}
                className="group flex flex-col gap-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-3xl"
              >
                <div className="w-full aspect-[16/10] relative rounded-3xl overflow-hidden border border-border/70 bg-muted shadow-[0_18px_42px_-18px_rgba(11,11,12,0.16)] dark:shadow-[0_24px_54px_-18px_rgba(0,0,0,0.65)]">
                  {work.coverImage &&
                  Array.isArray(work.coverImage) &&
                  work.coverImage.length > 0 &&
                  work.coverImage[0].url ? (
                    <Image
                      src={work.coverImage[0].url}
                      alt={work.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      quality={82}
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground font-fraunces text-2xl">
                      NXT.
                    </div>
                  )}

                  {/* Centered glassy arrow pill on hover (matches Home Work.tsx) */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center"
                  >
                    <div className="nav-glass w-14 h-14 rounded-full border flex items-center justify-center text-foreground translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 px-1">
                  <h2 className="text-2xl lg:text-3xl font-fraunces font-medium tracking-[-0.02em] text-foreground group-hover:text-accent transition-colors leading-snug">
                    {work.title}
                  </h2>
                  <p className="text-base text-muted-foreground line-clamp-2 leading-relaxed">
                    {work.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-28 bg-muted/40 rounded-3xl border border-border">
            <h2 className="text-2xl font-fraunces font-semibold mb-3">
              No case studies yet
            </h2>
            <p className="text-muted-foreground mb-8">
              Check back soon for our latest work.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors"
            >
              Return Home
            </Link>
          </div>
        )}
      </section>

      {/* Bottom Obsidian-Forest CTA */}
      <section className="container mx-auto px-6 mt-28 md:mt-36">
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
              Have a project in mind?
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              Let&apos;s discuss scope, timeline, and how NXT can bring it to
              life.
            </p>
          </div>

          <Link
            href="/contact"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium text-sm sm:text-base text-center transition-all active:scale-[0.98] shrink-0"
          >
            <span>Let&apos;s talk about it</span>
            <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
