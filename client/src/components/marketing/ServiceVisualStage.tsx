"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceData } from "@/data/services";

interface ServiceVisualStageProps {
  service: ServiceData;
  compact?: boolean;
}

const IDENTITY_MARKS = [
  { src: "/logos/arca-dark.svg", alt: "ARCA" },
  { src: "/logos/loam-dark.svg", alt: "Loam & Co." },
  { src: "/logos/rose-dark.svg", alt: "The Rosé Closet" },
  { src: "/logos/vendra-dark.svg", alt: "Vendra" },
];

const IDENTITY_SWATCHES = [
  { name: "Obsidian", hex: "#0B0B0C", bg: "#0B0B0C", border: "rgba(255,255,255,0.22)" },
  { name: "Viridian", hex: "#14634A", bg: "#14634A", border: "rgba(255,255,255,0.16)" },
  { name: "Stone", hex: "#DFD9CD", bg: "#DFD9CD", border: "rgba(255,255,255,0.16)" },
  { name: "Linen", hex: "#F4F1EA", bg: "#F4F1EA", border: "rgba(255,255,255,0.16)" },
];

function StrategyArtifact({ compact }: { compact?: boolean }) {
  return (
    <div className="flex flex-col h-full justify-between gap-4">
      {/* Positioning Matrix */}
      <div className="relative flex-1 min-h-[155px] rounded-2xl bg-white/[0.03] border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[11px] text-white/55">
          <span>Positioning Map</span>
          <span>Clarity vs. Velocity</span>
        </div>

        <div className="relative flex-1 my-3">
          {/* Subtle architectural crosshair grid */}
          <div className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
          <div className="absolute inset-x-0 top-1/4 h-px bg-white/[0.04]" />
          <div className="absolute inset-x-0 top-3/4 h-px bg-white/[0.04]" />

          {/* Market baseline dots */}
          <span className="absolute left-[22%] top-[68%] w-2 h-2 rounded-full bg-white/20" />
          <span className="absolute left-[36%] top-[58%] w-2 h-2 rounded-full bg-white/20" />
          <span className="absolute left-[44%] top-[74%] w-2 h-2 rounded-full bg-white/20" />
          <span className="absolute left-[58%] top-[60%] w-2 h-2 rounded-full bg-white/25" />

          {/* Target position vector */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 100"
            className="absolute inset-0 w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            <path
              d="M 74 60 Q 118 46 154 22"
              fill="none"
              stroke="#1e8262"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          </svg>

          {/* Target quadrant marker */}
          <div className="absolute right-[14%] top-[14%] flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#1e8262] ring-4 ring-[#1e8262]/25" />
            </span>
            <span className="text-[11px] font-medium text-white bg-[#1a1c1e] border border-white/15 px-2 py-0.5 rounded-md">
              Target Position
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-white/40">
          <span>Commodity</span>
          <span>Category Leader</span>
        </div>
      </div>

      {/* Phased Execution Roadmap */}
      {!compact && (
        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px] text-white/55">
            <span>Execution Roadmap</span>
            <span>3 Phases</span>
          </div>

          <div className="space-y-2.5">
            {[
              { label: "Discovery & Research", left: "0%", width: "42%" },
              { label: "Synthesis & Positioning", left: "28%", width: "44%" },
              { label: "MVP Roadmapping", left: "58%", width: "42%" },
            ].map((phase) => (
              <div key={phase.label} className="space-y-1">
                <div className="text-xs text-white/85">{phase.label}</div>
                <div className="h-2 w-full rounded-full bg-white/[0.06] relative overflow-hidden">
                  <div
                    style={{ left: phase.left, width: phase.width }}
                    className="absolute inset-y-0 rounded-full bg-[#1e8262]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function IdentityArtifact({ compact }: { compact?: boolean }) {
  return (
    <div className="flex flex-col h-full justify-between gap-4">
      {/* Typography + Palette Specimen */}
      <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-end justify-between border-b border-white/10 pb-3.5">
          <div>
            <span className="text-[11px] text-white/50 block mb-1">
              Type System
            </span>
            <span className="font-fraunces text-5xl sm:text-6xl font-semibold leading-none tracking-[-0.04em] text-white">
              Aa
            </span>
          </div>
          <div className="text-right space-y-0.5">
            <p className="text-xs font-medium text-white/90">
              Fraunces · Inter
            </p>
            <p className="text-[11px] text-white/50">
              Display &amp; Interface Scale
            </p>
          </div>
        </div>

        {/* Swatches */}
        <div className="grid grid-cols-4 gap-2">
          {IDENTITY_SWATCHES.map((swatch) => (
            <div key={swatch.name} className="space-y-1.5">
              <div
                style={{
                  backgroundColor: swatch.bg,
                  borderColor: swatch.border,
                }}
                className="h-9 sm:h-11 rounded-lg border"
              />
              <p className="text-[10px] text-white/60 leading-none truncate">
                {swatch.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Real Client Brand Marks */}
      {!compact && (
        <div className="flex-1 rounded-2xl bg-white/[0.03] border border-white/10 p-4 flex flex-col justify-between">
          <span className="text-[11px] text-white/50">
            Selected Brand Marks
          </span>
          <div className="grid grid-cols-2 gap-3 my-auto pt-3">
            {IDENTITY_MARKS.map((mark) => (
              <div
                key={mark.alt}
                className="h-14 rounded-xl bg-white/[0.03] border border-white/8 flex items-center justify-center px-4"
              >
                <img
                  src={mark.src}
                  alt={mark.alt}
                  className="max-h-6 w-auto object-contain opacity-90"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function DesignArtifact({ compact }: { compact?: boolean }) {
  return (
    <div className="flex flex-col h-full justify-between gap-4">
      {/* Real Shipped Interfaces Layered Cleanly */}
      <div className="relative flex-1 min-h-[175px] rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 sm:p-4 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] text-white/55 mb-2.5">
          <span>Shipped Interfaces</span>
          <span>Web &amp; Product UI</span>
        </div>

        <div className="relative flex-1 min-h-[140px]">
          {/* Primary product UI: Vendra Dashboard */}
          <div className="relative w-[88%] aspect-[16/10] rounded-xl overflow-hidden border border-white/15 shadow-2xl bg-[#18191b]">
            <Image
              src="/Vendra_dashboard.png"
              alt="Vendra product dashboard UI designed by NXT"
              fill
              sizes="(max-width: 1024px) 80vw, 420px"
              className="object-cover object-top"
            />
          </div>

          {/* Secondary editorial UI peek: ÀSÀ */}
          {!compact && (
            <div className="absolute right-0 bottom-0 w-[62%] aspect-[16/10] rounded-xl overflow-hidden border border-white/20 shadow-[0_18px_36px_rgba(0,0,0,0.75)] bg-[#141416]">
              <Image
                src="/asa-hero.png"
                alt="ÀSÀ editorial storefront designed by NXT"
                fill
                sizes="(max-width: 1024px) 55vw, 300px"
                className="object-cover object-top"
              />
            </div>
          )}
        </div>
      </div>

      {/* System Structure Strip */}
      {!compact && (
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "Spacing", value: "8px Rhythm" },
            { label: "Contrast", value: "WCAG AA" },
            { label: "Systems", value: "Tokens" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-white/[0.03] border border-white/10 px-3 py-2.5"
            >
              <p className="text-[10px] text-white/45">{item.label}</p>
              <p className="text-xs font-medium text-white/90 mt-0.5">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EngineeringArtifact({ compact }: { compact?: boolean }) {
  return (
    <div className="flex flex-col h-full justify-between gap-4">
      {/* Architecture Layers */}
      <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
        <div className="flex items-center justify-between text-[11px] text-white/55 mb-1">
          <span>System Architecture</span>
          <span>End-to-End</span>
        </div>

        {[
          {
            layer: "Interface",
            stack: "Next.js · React · TypeScript",
          },
          {
            layer: "Services",
            stack: "REST APIs · Auth · Payments",
          },
          {
            layer: "Delivery",
            stack: "Caching · Edge · QA",
          },
        ].map((tier, idx) => (
          <div key={tier.layer} className="relative">
            <div className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#1e8262]" />
                <span className="text-xs font-medium text-white">
                  {tier.layer}
                </span>
              </div>
              <span className="text-[11px] text-white/60">{tier.stack}</span>
            </div>
            {idx < 2 && (
              <div
                aria-hidden="true"
                className="w-px h-2 bg-white/15 mx-auto"
              />
            )}
          </div>
        ))}
      </div>

      {/* Clean Typed Delivery Snippet */}
      {!compact && (
        <div className="flex-1 rounded-2xl bg-[#0a0b0c] border border-white/10 p-4 font-mono text-[11px] leading-relaxed text-white/75 overflow-hidden flex flex-col justify-center">
          <div className="flex items-center gap-1.5 mb-3">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="ml-2 text-[10px] text-white/40 font-sans">
              release.config.ts
            </span>
          </div>
          <pre className="whitespace-pre-wrap">
            <code>
              <span className="text-[#4eb894]">export const</span>{" "}
              <span className="text-white">delivery</span> = {"{\n"}
              {"  "}stack:{" "}
              <span className="text-[#d6cfc2]">&quot;Next.js + Node&quot;</span>
              ,{"\n"}
              {"  "}types: <span className="text-[#4eb894]">strict</span>,{"\n"}
              {"  "}assets:{" "}
              <span className="text-[#d6cfc2]">[&quot;avif&quot;, &quot;webp&quot;]</span>
              ,{"\n"}
              {"  "}accessibility:{" "}
              <span className="text-[#d6cfc2]">&quot;WCAG AA&quot;</span>
              {"\n"}
              {"};"}
            </code>
          </pre>
        </div>
      )}
    </div>
  );
}

function ArtifactBody({
  slug,
  compact,
}: {
  slug: string;
  compact?: boolean;
}) {
  switch (slug) {
    case "strategy":
      return <StrategyArtifact compact={compact} />;
    case "identity":
      return <IdentityArtifact compact={compact} />;
    case "design":
      return <DesignArtifact compact={compact} />;
    case "engineering":
      return <EngineeringArtifact compact={compact} />;
    default:
      return <StrategyArtifact compact={compact} />;
  }
}

export default function ServiceVisualStage({
  service,
  compact = false,
}: ServiceVisualStageProps) {
  if (compact) {
    return (
      <div className="w-full rounded-2xl bg-[#111214] text-[#f3efe7] border border-border/70 p-4">
        <ArtifactBody slug={service.slug} compact />
      </div>
    );
  }

  return (
    <Link
      href={`/services/${service.slug}`}
      aria-label={`Explore ${service.name} service`}
      className="group relative flex flex-col justify-between w-full aspect-[4/5] rounded-3xl overflow-hidden bg-[#111214] text-[#f3efe7] border border-border/70 p-6 shadow-[0_24px_60px_-20px_rgba(11,11,12,0.28)] dark:shadow-[0_32px_70px_-16px_rgba(0,0,0,0.85)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {/* Active Interactive Discipline Artifact */}
      <div className="flex-1 min-h-0 flex flex-col">
        <ArtifactBody slug={service.slug} />
      </div>

      {/* Bottom Process Footer */}
      <div className="pt-5 mt-5 border-t border-white/10 flex items-end justify-between gap-4 shrink-0">
        <div className="space-y-2 min-w-0">
          <p className="text-2xl font-fraunces font-medium tracking-[-0.02em] text-white">
            {service.name}
          </p>
          <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-white/65">
            {service.process.map((step, stepIdx) => (
              <li
                key={step.title}
                className="inline-flex items-center gap-2.5"
              >
                <span>{step.title}</span>
                {stepIdx < service.process.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="w-1 h-1 rounded-full bg-white/35"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>

        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white transition-all duration-200 group-hover:bg-accent group-hover:border-accent shrink-0">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
