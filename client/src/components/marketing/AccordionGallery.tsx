"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus } from "lucide-react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface StudioStandard {
  id: string;
  shortTitle: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

const STUDIO_STANDARDS: StudioStandard[] = [
  {
    id: "in-house",
    shortTitle: "Built In-House",
    title: "100% Built In-House",
    description:
      "No outsourced handoffs or rotating contractors. Every strategy, brand system, and line of production code is crafted together under one roof.",
    image: "/images/services/strategy-editorial.jpg",
    imageAlt:
      "Architectural planning cards and studio notebooks on warm travertine",
    ctaLabel: "About NXT",
    ctaHref: "/about",
  },
  {
    id: "direct-access",
    shortTitle: "1:1 Team Access",
    title: "Direct 1:1 Team Access",
    description:
      "You work directly with the designers and engineers building your product — fewer layers, faster feedback loops, and zero lost context.",
    image: "/images/services/identity-editorial.jpg",
    imageAlt:
      "Tactile cotton stationery, obsidian card stock, and emerald linen swatches",
    ctaLabel: "Start a conversation",
    ctaHref: "/contact",
  },
  {
    id: "strategy-to-code",
    shortTitle: "Strategy Through Code",
    title: "Strategy Through Code",
    description:
      "We design what we build and build what we design — so typography, visual hierarchy, and interaction craft survive intact all the way to launch.",
    image: "/images/services/design-editorial.jpg",
    imageAlt:
      "Minimalist studio display on travertine showing modular design grids",
    ctaLabel: "Explore Design",
    ctaHref: "/services/design",
  },
  {
    id: "engineered-to-last",
    shortTitle: "Engineered to Last",
    title: "Engineered to Last",
    description:
      "Typed full-stack architecture, accessible interfaces, and fast asset delivery built to scale reliably long after your launch day.",
    image: "/images/services/engineering-editorial.jpg",
    imageAlt:
      "Precision CNC-milled matte aluminum blocks with a translucent emerald prism",
    ctaLabel: "Explore Engineering",
    ctaHref: "/services/engineering",
  },
];

export default function AccordionGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileItemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pendingMobileScrollRef = useRef<number | null>(null);

  const handleMobileSelect = (index: number) => {
    if (index === activeIndex) return;
    pendingMobileScrollRef.current = index;
    setActiveIndex(index);
  };

  useIsomorphicLayoutEffect(() => {
    const idx = pendingMobileScrollRef.current;
    if (idx === null) return;
    pendingMobileScrollRef.current = null;

    if (typeof window === "undefined" || window.innerWidth >= 1024) return;
    const el = mobileItemRefs.current[idx];
    if (!el) return;

    const navbarClearance = 104;
    const rect = el.getBoundingClientRect();
    if (rect.top < navbarClearance || rect.top > window.innerHeight * 0.45) {
      const targetY = Math.max(0, window.scrollY + rect.top - navbarClearance);
      window.scrollTo({ top: targetY, behavior: "auto" });
    }
  }, [activeIndex]);

  return (
    <section
      id="why-nxt"
      className="w-full py-24 md:py-32 bg-background relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        {/* ── Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5 text-sm md:text-base font-semibold text-foreground mb-4">
              <span className="w-2 h-2 rounded-full bg-accent inline-block" />
              <span>Why NXT</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-fraunces font-semibold tracking-[-0.03em] leading-[1.06] text-foreground">
              Built for teams that care about the craft.
            </h2>
          </div>

          <p className="text-base md:text-lg text-muted-foreground max-w-[38ch] leading-relaxed">
            Four studio commitments behind every identity, website, and software
            product we ship.
          </p>
        </div>

        {/* ── Desktop Horizontal Expanding Accordion Gallery (lg+) ── */}
        <div
          className="hidden lg:flex gap-3.5 w-full"
          style={{ height: "520px" }}
          role="region"
          aria-label="Why work with NXT Studio"
        >
          {STUDIO_STANDARDS.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveIndex(index)}
                style={{
                  flexGrow: isActive ? 4.2 : 1,
                  flexShrink: 1,
                  flexBasis: 0,
                  minWidth: 0,
                  transition:
                    "flex-grow 520ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="group relative h-full rounded-3xl overflow-hidden border border-border/70 bg-[#111214]"
              >
                {/* Full-bleed Editorial Photograph */}
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 1280px) 60vw, 760px"
                  quality={82}
                  className={`object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${
                    isActive ? "scale-100" : "scale-105 group-hover:scale-100"
                  }`}
                />

                {/* High-Contrast Scrim */}
                <div
                  aria-hidden="true"
                  style={{
                    background: isActive
                      ? "linear-gradient(to top, rgba(11,11,12,0.92) 0%, rgba(11,11,12,0.52) 48%, rgba(11,11,12,0.14) 100%)"
                      : "linear-gradient(to top, rgba(11,11,12,0.78) 0%, rgba(11,11,12,0.54) 55%, rgba(11,11,12,0.44) 100%)",
                    transition: "background 400ms ease",
                  }}
                  className="absolute inset-0"
                />

                {/* Accessible Panel Activator Button (no nested interactive tags) */}
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-label={`${item.title}${isActive ? " (expanded)" : " — expand"}`}
                  onClick={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") {
                      e.preventDefault();
                      setActiveIndex((index + 1) % STUDIO_STANDARDS.length);
                    } else if (e.key === "ArrowLeft") {
                      e.preventDefault();
                      setActiveIndex(
                        (index - 1 + STUDIO_STANDARDS.length) %
                          STUDIO_STANDARDS.length,
                      );
                    }
                  }}
                  className="absolute inset-0 z-10 w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent rounded-3xl"
                />

                {/* Collapsed Vertical Slice Title */}
                <div
                  aria-hidden={isActive}
                  className={`pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-between py-7 px-3 transition-opacity duration-300 ${
                    isActive ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-white/70 group-hover:bg-[#4eb894] transition-colors" />
                  <span
                    style={{ writingMode: "vertical-rl" }}
                    className="rotate-180 font-fraunces text-xl font-medium tracking-tight text-white whitespace-nowrap drop-shadow-md"
                  >
                    {item.shortTitle}
                  </span>
                </div>

                {/* Expanded Active Content */}
                <div
                  aria-hidden={!isActive}
                  className={`absolute inset-x-0 bottom-0 z-20 p-8 xl:p-10 flex flex-col items-start transition-all duration-300 ease-out motion-reduce:transition-none pointer-events-none ${
                    isActive
                      ? "opacity-100 translate-y-0 delay-100"
                      : "opacity-0 translate-y-4"
                  }`}
                >
                  <h3 className="font-fraunces text-3xl xl:text-4xl font-semibold tracking-tight text-white leading-tight max-w-[18ch]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm xl:text-base text-white/85 leading-relaxed max-w-[46ch]">
                    {item.description}
                  </p>
                  <Link
                    href={item.ctaHref}
                    tabIndex={isActive ? 0 : -1}
                    className="pointer-events-auto relative z-30 mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-accent backdrop-blur-md border border-white/25 hover:border-accent px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Mobile & Tablet Vertical Expanding Accordion (< lg) ── */}
        <div
          className="lg:hidden flex flex-col gap-3"
          role="region"
          aria-label="Why work with NXT Studio"
        >
          {STUDIO_STANDARDS.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  mobileItemRefs.current[index] = el;
                }}
                style={{
                  minHeight: isActive ? "340px" : "84px",
                  height: isActive ? "auto" : "84px",
                }}
                className={`relative w-full rounded-2xl overflow-hidden border border-border/70 bg-[#111214] motion-reduce:transition-none ${
                  isActive ? "transition-all duration-300 ease-out" : ""
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="100vw"
                  quality={80}
                  className="object-cover"
                />

                <div
                  aria-hidden="true"
                  style={{
                    background: isActive
                      ? "linear-gradient(to top, rgba(11,11,12,0.92) 0%, rgba(11,11,12,0.58) 55%, rgba(11,11,12,0.32) 100%)"
                      : "rgba(11,11,12,0.66)",
                  }}
                  className="absolute inset-0 transition-opacity duration-300"
                />

                {/* Top Toggle Bar */}
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => handleMobileSelect(index)}
                  style={{ height: "84px" }}
                  className="relative z-20 w-full flex items-center justify-between gap-4 px-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                >
                  <span className="font-fraunces text-xl sm:text-2xl font-medium text-white tracking-tight">
                    {item.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-full border shrink-0 transition-colors ${
                      isActive
                        ? "bg-accent border-accent text-accent-foreground"
                        : "bg-white/10 border-white/30 text-white"
                    }`}
                  >
                    {isActive ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {/* Expanded Mobile Details */}
                {isActive && (
                  <div className="relative z-20 px-5 pt-16 pb-6 flex flex-col items-start">
                    <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-[44ch]">
                      {item.description}
                    </p>
                    <Link
                      href={item.ctaHref}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-accent backdrop-blur-md border border-white/25 hover:border-accent px-5 py-2.5 text-sm font-medium text-white transition-colors"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
