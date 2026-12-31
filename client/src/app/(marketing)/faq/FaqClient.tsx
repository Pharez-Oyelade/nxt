"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import Link from "next/link";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We specialize in end-to-end digital product design and development. This includes brand identity, UI/UX design, full-stack web and mobile engineering, and ongoing strategic product support. We focus on building products that look sharp and perform reliably.",
  },
  {
    question: "What is your typical project timeline?",
    answer:
      "Timelines vary depending on the scope and complexity of the project. A typical branding and marketing website takes 4–8 weeks, while comprehensive web applications and platforms generally require 12–16 weeks from discovery to launch.",
  },
  {
    question: "How do you handle project pricing?",
    answer:
      "We offer both fixed-price and retainer-based pricing models depending on your needs. For well-defined scopes, we provide a fixed project cost. For ongoing product development or teams needing flexible engineering capacity, we offer monthly retainers.",
  },
  {
    question: "Do you work with startups or established companies?",
    answer:
      "Both. We partner with ambitious early-stage startups to help them define their brand and ship their MVP, as well as established companies looking to modernize their digital presence and scale engineering output.",
  },
  {
    question: "What technology stack do you use?",
    answer:
      "We are framework-agnostic but strongly prefer modern, performant stacks. For the frontend, we primarily use React, Next.js, and TypeScript. For the backend, we build with Node.js, Express, or serverless architectures backed by MongoDB or PostgreSQL.",
  },
  {
    question: "Will I own the intellectual property (IP)?",
    answer:
      "Absolutely. Once the project is completed and final payments are cleared, all intellectual property, source code, and design assets are fully transferred to you.",
  },
];

export default function FaqClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pendingScrollRef = useRef<number | null>(null);

  const toggleAccordion = (index: number) => {
    const next = openIndex === index ? null : index;
    if (next !== null && typeof window !== "undefined" && window.innerWidth < 1024) {
      pendingScrollRef.current = next;
    }
    setOpenIndex(next);
  };

  useIsomorphicLayoutEffect(() => {
    const idx = pendingScrollRef.current;
    if (idx === null) return;
    pendingScrollRef.current = null;

    if (typeof window === "undefined" || window.innerWidth >= 1024) return;
    const el = itemRefs.current[idx];
    if (!el) return;

    const navbarClearance = 104;
    const rect = el.getBoundingClientRect();
    if (rect.top < navbarClearance || rect.top > window.innerHeight * 0.55) {
      const targetY = Math.max(0, window.scrollY + rect.top - navbarClearance);
      window.scrollTo({ top: targetY, behavior: "auto" });
    }
  }, [openIndex]);

  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-24 bg-background flex flex-col">
      <div className="container mx-auto px-6 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-6xl mx-auto w-full">
          {/* ── Left Column: Sticky Centered Header & Dark Callout ── */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left lg:sticky lg:top-28">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-fraunces font-semibold tracking-[-0.03em] leading-[1.04] text-foreground mb-6">
              Questions &amp; <br /> Answers.
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-10 max-w-[36ch]">
              Everything you need to know about our process, pricing, and how we
              build digital products.
            </p>

            {/* Dark Obsidian-Forest Callout Card */}
            <div
              style={{ backgroundColor: "#101412" }}
              className="w-full p-7 sm:p-8 rounded-3xl border border-border/70 text-[#f3efe7] text-left space-y-4"
            >
              <h2 className="text-2xl font-fraunces font-semibold text-white">
                Still have questions?
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Didn&apos;t find what you were looking for? Reach out directly
                and we&apos;ll reply within 24 hours.
              </p>
              <div className="pt-1">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-full font-medium text-sm transition-all active:scale-[0.98]"
                >
                  <span>Get in touch</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

          {/* ── Right Column: Background-Styled Accordion Cards (No Left Border) ── */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;

              return (
                <div
                  key={faq.question}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  className={`rounded-3xl border transition-all duration-300 ${
                    isOpen
                      ? "bg-sidebar border-accent/35 shadow-[0_14px_34px_-18px_rgba(11,11,12,0.16)] dark:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.65)]"
                      : "bg-background border-border hover:border-foreground/25 hover:bg-sidebar/40"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center justify-between gap-4 p-6 sm:p-7 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-3xl"
                  >
                    <h3
                      className={`text-xl sm:text-2xl font-fraunces font-medium tracking-[-0.015em] leading-snug transition-colors duration-200 ${
                        isOpen
                          ? "text-foreground"
                          : "text-foreground/85 group-hover:text-foreground"
                      }`}
                    >
                      {faq.question}
                    </h3>

                    <span
                      aria-hidden="true"
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200 shrink-0 ${
                        isOpen
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border bg-muted/60 text-foreground/80 group-hover:border-accent/50 group-hover:text-accent"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    className={`grid motion-reduce:transition-none ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-300 ease-out"
                        : "grid-rows-[0fr] opacity-0 lg:transition-[grid-template-rows,opacity] lg:duration-300 lg:ease-out"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 sm:px-7 pb-6 sm:pb-7 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-[58ch]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
