"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const toBlockId = (content: string) =>
  content
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

export default function CaseStudyClient({ study }: { study: any }) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (!study) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-15% 0px -60% 0px" },
    );

    const sections = document.querySelectorAll(".scroll-section");
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, [study]);

  const coverImageUrl =
    study.coverImage && study.coverImage.length > 0
      ? study.coverImage[0].url
      : null;
  const headingBlocks =
    study.contentBlocks?.filter((block: any) => block.type === "heading") || [];

  return (
    <div className="min-h-screen bg-background pt-32 md:pt-40 pb-24 relative">
      <div className="container mx-auto px-6">
        {/* Back link */}
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Work</span>
        </Link>

        {/* Hero Section */}
        <header className="mb-14 md:mb-20 max-w-4xl">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground mb-4">
            <span className="w-2 h-2 rounded-full bg-accent inline-block" />
            <span>Case Study</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-fraunces font-semibold leading-[1.06] tracking-[-0.03em] text-foreground mb-6">
            {study.title}
          </h1>
          {study.description && (
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl">
              {study.description}
            </p>
          )}
        </header>

        {/* Cover Image */}
        {coverImageUrl && (
          <div className="w-full aspect-[16/10] md:aspect-[21/9] relative rounded-3xl overflow-hidden mb-16 md:mb-24 border border-border/70 bg-muted shadow-[0_24px_60px_-20px_rgba(11,11,12,0.18)] dark:shadow-[0_32px_70px_-16px_rgba(0,0,0,0.75)]">
            <Image
              src={coverImageUrl}
              alt={study.title}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              quality={85}
              className="object-cover object-top hover:scale-[1.02] transition-transform duration-700 ease-out motion-reduce:transition-none"
              priority
            />
          </div>
        )}

        {/* Two-Column Editorial Layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 relative">
          {/* Left: Sticky Table of Contents */}
          {headingBlocks.length > 0 && (
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-28">
                <div className="flex items-center gap-2.5 mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <h4 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    Contents
                  </h4>
                </div>

                <nav className="flex flex-col gap-3 border-l border-border">
                  {headingBlocks.map((block: any, idx: number) => {
                    const blockId = toBlockId(block.content);
                    const isCurrent = activeId === blockId;
                    return (
                      <a
                        key={idx}
                        href={`#${blockId}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document
                            .getElementById(blockId)
                            ?.scrollIntoView({ behavior: "smooth" });
                          setActiveId(blockId);
                        }}
                        className={`text-sm transition-colors duration-200 border-l-2 -ml-px pl-4 py-1 ${
                          isCurrent
                            ? "text-accent border-accent font-medium"
                            : "text-muted-foreground border-transparent hover:text-foreground hover:border-foreground/30"
                        }`}
                      >
                        {block.content}
                      </a>
                    );
                  })}
                </nav>
              </div>
            </aside>
          )}

          {/* Right: Article Content Blocks */}
          <article className="flex-1 space-y-10 md:space-y-14 max-w-3xl">
            {study.contentBlocks?.map((block: any, idx: number) => {
              switch (block.type) {
                case "heading": {
                  const blockId = toBlockId(block.content);
                  return (
                    <div
                      key={idx}
                      id={blockId}
                      className="scroll-section scroll-mt-28 pt-8 border-t border-border/60 first:pt-0 first:border-t-0"
                    >
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-fraunces font-semibold tracking-[-0.02em] text-foreground leading-snug">
                        {block.content}
                      </h2>
                    </div>
                  );
                }
                case "text":
                  return (
                    <div
                      key={idx}
                      className="text-base sm:text-lg text-muted-foreground leading-relaxed"
                    >
                      <p>{block.content}</p>
                    </div>
                  );
                case "image":
                  return (
                    <div
                      key={idx}
                      className="w-full relative rounded-2xl overflow-hidden border border-border/70 bg-muted shadow-md my-8"
                    >
                      <img
                        src={block.content}
                        alt={`${study.title} visual`}
                        loading="lazy"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  );
                case "quote":
                  return (
                    <blockquote
                      key={idx}
                      className="my-10 py-6 px-7 sm:px-9 border-l-2 border-accent bg-muted/60 rounded-r-2xl"
                    >
                      <p className="text-xl sm:text-2xl font-fraunces font-medium text-foreground leading-relaxed">
                        &ldquo;{block.content}&rdquo;
                      </p>
                    </blockquote>
                  );
                default:
                  return null;
              }
            })}
          </article>
        </div>

        {/* Bottom Obsidian-Forest CTA */}
        <div
          style={{ backgroundColor: "#101412" }}
          className="mt-24 md:mt-32 rounded-3xl border border-border/70 p-8 sm:p-12 lg:p-16 text-[#f3efe7] flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="max-w-xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#4eb894]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4eb894]" />
              <span>Next Project</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-fraunces font-semibold tracking-[-0.025em] leading-tight text-white">
              Building something ambitious?
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              Let&apos;s talk about how NXT can design and engineer your next
              product.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-accent hover:bg-accent/90 px-7 py-3.5 text-sm sm:text-base font-medium text-accent-foreground transition-all active:scale-[0.98]"
            >
              <span>Start a project</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-md px-6 py-3.5 text-sm sm:text-base font-medium text-white transition-colors"
            >
              <span>All work</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
