"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { servicesData } from "@/data/services";
import ServiceVisualStage from "./ServiceVisualStage";

// Stable references so React only applies initial SSR styles on mount
// and never overwrites GSAP's animated inline height/opacity on re-renders.
const INITIAL_OPEN_STYLE: React.CSSProperties = { height: "auto", opacity: 1 };
const INITIAL_CLOSED_STYLE: React.CSSProperties = { height: 0, opacity: 0 };

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const activeService = servicesData[activeIndex];

  // Clean up any active GSAP timeline on unmount
  useEffect(() => {
    return () => {
      tlRef.current?.kill();
    };
  }, []);

  const selectService = useCallback((nextIndex: number, fromClick = false) => {
    const prevIndex = activeIndexRef.current;
    if (nextIndex === prevIndex) return;

    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);

    tlRef.current?.kill();

    const panels = panelRefs.current;
    const nextPanel = panels[nextIndex];
    const nextItem = itemRefs.current[nextIndex];
    if (!nextPanel) return;

    const isMobile =
      typeof window !== "undefined" && window.innerWidth < 1024;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      panels.forEach((panel, idx) => {
        if (!panel) return;
        gsap.set(panel, {
          height: idx === nextIndex ? "auto" : 0,
          opacity: idx === nextIndex ? 1 : 0,
        });
      });

      if (fromClick && isMobile && nextItem) {
        const rect = nextItem.getBoundingClientRect();
        if (rect.top < 104 || rect.top > window.innerHeight * 0.5) {
          window.scrollTo({
            top: Math.max(0, window.scrollY + rect.top - 104),
            behavior: "auto",
          });
        }
      }
      return;
    }

    // Measure current rendered heights before starting synchronized tween
    const currentHeights = panels.map((panel) =>
      panel ? panel.getBoundingClientRect().height : 0,
    );

    // Measure target expanded height of the opening panel without visual flash
    const prevInlineHeight = nextPanel.style.height;
    nextPanel.style.height = "auto";
    const targetHeight = nextPanel.scrollHeight;
    nextPanel.style.height = prevInlineHeight || `${currentHeights[nextIndex]}px`;

    // Lock every closing panel to its exact current pixel height so both animate in lockstep
    panels.forEach((panel, idx) => {
      if (!panel) return;
      gsap.set(panel, { height: currentHeights[idx] });
    });

    // For mobile click, track smooth viewport anchor so the tapped header glides cleanly below navbar
    const shouldAnchorMobile = Boolean(fromClick && isMobile && nextItem);
    const startViewportTop =
      shouldAnchorMobile && nextItem
        ? nextItem.getBoundingClientRect().top
        : 0;
    const navbarClearance = 108;
    const desiredEndTop =
      startViewportTop < navbarClearance ||
      startViewportTop > window.innerHeight * 0.42
        ? navbarClearance
        : startViewportTop;

    const tl = gsap.timeline({
      onUpdate: () => {
        if (!shouldAnchorMobile || !nextItem) return;
        const p = tl.progress();
        // Smooth ease-out interpolation of target screen Y while panels cross-animate
        const eased = 1 - Math.pow(1 - p, 3);
        const expectedTop =
          startViewportTop + (desiredEndTop - startViewportTop) * eased;
        const actualTop = nextItem.getBoundingClientRect().top;
        const drift = actualTop - expectedTop;
        if (Math.abs(drift) > 0.5) {
          window.scrollBy(0, drift);
        }
      },
      onComplete: () => {
        gsap.set(nextPanel, { height: "auto", opacity: 1 });
        panels.forEach((panel, idx) => {
          if (panel && idx !== nextIndex) {
            gsap.set(panel, { height: 0, opacity: 0 });
          }
        });
      },
    });

    const duration = 0.42;
    const ease = "power3.inOut";

    // Close all other open panels in exact lockstep with the opening panel
    panels.forEach((panel, idx) => {
      if (!panel || idx === nextIndex) return;
      if (currentHeights[idx] > 0.5) {
        tl.to(
          panel,
          {
            height: 0,
            opacity: 0,
            duration,
            ease,
            overwrite: "auto",
          },
          0,
        );
      } else {
        gsap.set(panel, { height: 0, opacity: 0 });
      }
    });

    // Simultaneously expand the newly selected panel
    tl.to(
      nextPanel,
      {
        height: targetHeight,
        opacity: 1,
        duration,
        ease,
        overwrite: "auto",
      },
      0,
    );

    tlRef.current = tl;
  }, []);

  return (
    <section
      id="services"
      className="w-full py-24 md:py-32 scroll-mt-24 bg-background relative"
    >
      <div className="container mx-auto px-6">
        {/* ── Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 md:pb-16 border-b border-border">
          <div className="max-w-xl">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-fraunces font-semibold tracking-[-0.03em] leading-[1.06] text-foreground">
              What NXT does
            </h2>
            <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-[44ch]">
              Four integrated disciplines — from defining what you should build
              to shipping fast, resilient software.
            </p>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm md:text-base font-medium text-foreground hover:text-accent transition-colors w-max py-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
          >
            <span>All services</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* ── Interactive Split Editorial Stage ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 pt-4 lg:pt-8 items-start">
          {/* Left Column: Expandable Service Index */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-border">
            {servicesData.map((service, index) => {
              const isActive = index === activeIndex;
              const panelId = `service-panel-${service.slug}`;

              return (
                <div
                  key={service.slug}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  onMouseEnter={() => {
                    if (
                      typeof window !== "undefined" &&
                      window.innerWidth >= 1024
                    ) {
                      selectService(index, false);
                    }
                  }}
                  className="relative py-6 md:py-7 transition-colors"
                >
                  {/* Subtle left emerald indicator on active discipline */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:block absolute left-0 top-6 bottom-6 w-[2px] rounded-full bg-accent transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div className="lg:pl-6">
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => selectService(index, true)}
                      onFocus={() => {
                        if (
                          typeof window !== "undefined" &&
                          window.innerWidth >= 1024
                        ) {
                          selectService(index, false);
                        }
                      }}
                      className="w-full flex items-center justify-between gap-4 text-left py-1 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
                    >
                      <h3
                        className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-fraunces font-medium tracking-[-0.02em] leading-tight transition-colors duration-200 ${
                          isActive
                            ? "text-foreground"
                            : "text-foreground/55 group-hover:text-foreground"
                        }`}
                      >
                        {service.name}
                      </h3>

                      <span
                        aria-hidden="true"
                        className={`inline-flex items-center justify-center w-11 h-11 rounded-full border transition-all duration-200 shrink-0 ${
                          isActive
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-border text-muted-foreground group-hover:border-foreground/40 group-hover:text-foreground"
                        }`}
                      >
                        {isActive ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {/* Synchronized GSAP Height Container */}
                    <div
                      id={panelId}
                      ref={(el) => {
                        panelRefs.current[index] = el;
                      }}
                      style={
                        index === 0 ? INITIAL_OPEN_STYLE : INITIAL_CLOSED_STYLE
                      }
                      className="overflow-hidden"
                    >
                      <div className="pt-5 pb-2 space-y-6">
                        {/* Compact inline discipline artifact on Mobile & Tablet (< lg) */}
                        <div className="lg:hidden">
                          <ServiceVisualStage service={service} compact />
                        </div>

                        <div className="space-y-2.5 max-w-[58ch]">
                          <p className="text-base sm:text-lg font-medium text-foreground leading-snug">
                            {service.subtitle}
                          </p>
                          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                            {service.description}
                          </p>
                        </div>

                        {/* Concrete Capabilities Grid */}
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
                          {service.capabilities.map((capability) => (
                            <li
                              key={capability}
                              className="flex items-center gap-2.5 text-sm text-foreground/85"
                            >
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                              />
                              <span>{capability}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Process summary on Mobile & Tablet */}
                        <div className="lg:hidden pt-1 text-xs text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-1">
                          {service.process.map((step, stepIdx) => (
                            <span
                              key={step.title}
                              className="inline-flex items-center gap-2"
                            >
                              <span>{step.title}</span>
                              {stepIdx < service.process.length - 1 && (
                                <span
                                  aria-hidden="true"
                                  className="opacity-50"
                                >
                                  /
                                </span>
                              )}
                            </span>
                          ))}
                        </div>

                        <div className="pt-1">
                          <Link
                            href={`/services/${service.slug}`}
                            tabIndex={isActive ? 0 : -1}
                            className="group/link inline-flex items-center gap-2 text-sm sm:text-base font-medium text-accent hover:text-accent/80 transition-colors py-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
                          >
                            <span>Explore {service.name}</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Interactive Discipline Stage (lg+) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <ServiceVisualStage service={activeService} />
          </div>
        </div>
      </div>
    </section>
  );
}
