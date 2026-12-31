"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useGetCaseStudies } from "@/hooks/useCaseStudies";

export default function Work() {
  const { data: caseStudies = [], isLoading } = useGetCaseStudies();

  const publishedCaseStudies = Array.isArray(caseStudies)
    ? caseStudies
        .filter((cs: any) => cs.status === "published" || !cs.status)
        .sort((a: any, b: any) => (a.order || 0) - (b.order || 0))
    : [];

  return (
    <section
      id="work"
      className="w-full bg-sidebar border-y border-border/60 py-24 md:py-32 relative z-10"
    >
      <div className="container mx-auto px-6">
        {/* ── Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div className="max-w-xl">
            {/* <div className="flex items-center gap-2.5 text-sm md:text-base font-semibold text-foreground mb-4">
              <span className="w-2 h-2 rounded-full bg-accent inline-block" />
              <span>Selected Work</span>
            </div> */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-fraunces font-semibold tracking-[-0.03em] leading-[1.06] text-foreground">
              Products shipped.
            </h2>
          </div>

          <Link
            href="/work"
            className="group inline-flex items-center gap-2 text-sm md:text-base font-medium text-foreground hover:text-accent transition-colors w-max py-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
          >
            <span>View all work</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* ── Staggered 2-Column Editorial Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {isLoading ? (
            [...Array(4)].map((_, idx) => (
              <div
                key={idx}
                className={`flex flex-col gap-5 animate-pulse ${idx % 2 !== 0 ? "md:mt-16" : ""}`}
              >
                <div className="bg-background/70 rounded-3xl aspect-[16/10] w-full border border-border/60" />
                <div className="w-2/3 h-7 bg-background/70 rounded-lg" />
                <div className="w-full h-12 bg-background/70 rounded-lg" />
              </div>
            ))
          ) : publishedCaseStudies.length > 0 ? (
            publishedCaseStudies.map((study: any, idx: number) => {
              const imageUrl =
                study.coverImage && study.coverImage.length > 0
                  ? study.coverImage[0].url
                  : "";

              return (
                <Link
                  href={`/case-studies/${study.slug || study._id}`}
                  key={study._id}
                  className={`group flex flex-col gap-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-3xl ${
                    idx % 2 !== 0 ? "md:mt-16" : ""
                  }`}
                >
                  <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-border/70 bg-background/60 shadow-[0_18px_42px_-18px_rgba(11,11,12,0.16)] dark:shadow-[0_24px_54px_-18px_rgba(0,0,0,0.65)]">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={study.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        quality={82}
                        className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out motion-reduce:transition-none"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground font-fraunces text-2xl">
                        NXT.
                      </div>
                    )}

                    {/* Centered glassy arrow affordance on hover */}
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
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-2xl lg:text-3xl font-fraunces font-medium tracking-[-0.02em] text-foreground group-hover:text-accent transition-colors leading-snug">
                        {study.title}
                      </h3>
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1.5 md:hidden" />
                    </div>
                    {study.description && (
                      <p className="text-muted-foreground text-base leading-relaxed line-clamp-2 max-w-[52ch]">
                        {study.description}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="col-span-full py-16 text-center text-muted-foreground border border-dashed border-border rounded-3xl bg-background/50">
              No selected works available at the moment.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
