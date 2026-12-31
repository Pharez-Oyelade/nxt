"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export interface HeroWorkItem {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  priority?: boolean;
}

export const HERO_WORKS: HeroWorkItem[] = [
  {
    id: "asa",
    title: "ÀSÀ",
    category: "Luxury Atelier",
    src: "/asa-hero.png",
    alt: "ÀSÀ heritage fashion editorial website",
    priority: true,
  },
  {
    id: "vendra",
    title: "Vendra",
    category: "Commerce SaaS",
    src: "/vendra-hero.png",
    alt: "Vendra vendor operations platform",
    priority: true,
  },
  {
    id: "loam",
    title: "Loam & Co.",
    category: "Brand & E-Commerce",
    src: "/loam-hero.png",
    alt: "Loam & Co. specialty coffee subscription website",
    priority: true,
  },
  {
    id: "arca",
    title: "ARCA",
    category: "Real Estate Platform",
    src: "/arca_hero.png",
    alt: "ARCA luxury real estate search experience",
  },
  {
    id: "aesthesia",
    title: "Aesthesia",
    category: "Fashion Commerce",
    src: "/aesthesia-hero.jpg",
    alt: "Aesthesia fashion e-commerce storefront",
  },
  {
    id: "waypoint",
    title: "Waypoint",
    category: "AI Travel Product",
    src: "/waypoint-hero.png",
    alt: "Waypoint collaborative travel planning app",
  },
  {
    id: "rose",
    title: "The Rosé Closet",
    category: "Editorial Retail",
    src: "/rose-hero.png",
    alt: "The Rosé Closet contemporary fashion store",
  },
];

export default function HeroShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft > 8);
    setCanNext(track.scrollLeft < maxScroll - 8);

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let closestDist = Infinity;

    slideRefs.current.forEach((el, idx) => {
      if (!el) return;
      const slideCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIndex = idx;
      }
    });

    setActiveIndex(closestIndex);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollState();
    track.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      track.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollToSlide = useCallback((index: number) => {
    const track = trackRef.current;
    const target = slideRefs.current[index];
    if (!track || !target) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const targetLeft =
      target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2;

    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, []);

  const handleStep = useCallback(
    (delta: number) => {
      const next = Math.max(
        0,
        Math.min(HERO_WORKS.length - 1, activeIndex + delta),
      );
      scrollToSlide(next);
    },
    [activeIndex, scrollToSlide],
  );

  return (
    <div
      className="relative w-full mt-8 md:mt-10"
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected NXT Studio projects"
    >
      {/* Subtle side edge fades on desktop */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-16 lg:w-28 z-10 bg-gradient-to-r from-background to-transparent"
      />
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-16 lg:w-28 z-10 bg-gradient-to-l from-background to-transparent"
      />

      {/* Horizontal Carousel Track */}
      <div
        ref={trackRef}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            handleStep(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            handleStep(-1);
          }
        }}
        className="flex items-stretch gap-5 md:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth px-6 md:px-16 lg:px-24 pb-4 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {HERO_WORKS.map((work, index) => {
          const isCurrent = index === activeIndex;
          return (
            <Link
              key={work.id}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              href="/work"
              aria-label={`${work.title} — ${work.category}. View portfolio`}
              className="snap-center shrink-0 w-[82vw] max-w-[330px] sm:w-[400px] sm:max-w-none md:w-[430px] lg:w-[450px] xl:w-[490px] group flex flex-col gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
            >
              <div
                className={`relative w-full aspect-[16/10] rounded-2xl overflow-hidden border bg-muted transition-all duration-300 shadow-[0_18px_42px_-16px_rgba(11,11,12,0.18)] dark:shadow-[0_24px_54px_-16px_rgba(0,0,0,0.75)] ${
                  isCurrent
                    ? "border-foreground/20 dark:border-white/25"
                    : "border-border/80 dark:border-white/10 group-hover:border-accent/60"
                }`}
              >
                <Image
                  src={work.src}
                  alt={work.alt}
                  fill
                  priority={work.priority}
                  loading={work.priority ? "eager" : "lazy"}
                  quality={82}
                  sizes="(max-width: 640px) 82vw, (max-width: 1024px) 460px, 540px"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex items-center justify-between px-1">
                <div className="flex items-baseline gap-2.5 min-w-0">
                  <span className="text-sm md:text-base font-medium text-foreground group-hover:text-accent transition-colors truncate">
                    {work.title}
                  </span>
                  <span className="text-xs md:text-sm text-muted-foreground truncate">
                    {work.category}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Controls & Slide Indicators */}
      <div className="container mx-auto px-6 mt-2.5 md:mt-3 flex items-center justify-between">
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Choose a project slide"
        >
          {HERO_WORKS.map((work, index) => {
            const isCurrent = index === activeIndex;
            return (
              <button
                key={work.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`View ${work.title}`}
                onClick={() => scrollToSlide(index)}
                className="py-2 px-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "w-7 bg-accent"
                      : "w-2 bg-border hover:bg-muted-foreground/60"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            disabled={!canPrev}
            aria-label="Previous project"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background text-foreground transition-colors hover:border-accent hover:text-accent disabled:opacity-35 disabled:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            disabled={!canNext}
            aria-label="Next project"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background text-foreground transition-colors hover:border-accent hover:text-accent disabled:opacity-35 disabled:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
