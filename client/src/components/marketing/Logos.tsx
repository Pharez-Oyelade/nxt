"use client";

import LogoLoop from "../LogoLoop";

// const techLogos = [
//   { node: <SiReact />, title: "React", href: "https://react.dev" },
//   { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
//   { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
//   { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
// ];

// Alternative with image sources
const imageLogos = [
  {
    src: "/logos/arca-light.svg",
    darkSrc: "/logos/arca-dark.svg",
    alt: "ARCA",
    href: "https://arca-jade.vercel.app/",
  },
  {
    src: "/logos/loam-light.svg",
    darkSrc: "/logos/loam-dark.svg",
    alt: "Loam & Co.",
    href: "#",
  },
  {
    src: "/logos/rose-light.svg",
    darkSrc: "/logos/rose-dark.svg",
    alt: "Rose closet",
    href: "https://rose-closet.vercel.app/",
  },
  {
    src: "/logos/vendra-light.svg",
    darkSrc: "/logos/vendra-dark.svg",
    alt: "Vendra",
    href: "https://store-v1-seven.vercel.app/",
  },
  {
    src: "/logos/arca-light.svg",
    darkSrc: "/logos/arca-dark.svg",
    alt: "ARCA",
    href: "https://arca-jade.vercel.app/",
  },
  {
    src: "/logos/loam-light.svg",
    darkSrc: "/logos/loam-dark.svg",
    alt: "Loam & Co.",
    href: "#",
  },
  {
    src: "/logos/rose-light.svg",
    darkSrc: "/logos/rose-dark.svg",
    alt: "Rose closet",
    href: "https://rose-closet.vercel.app/",
  },
  {
    src: "/logos/vendra-light.svg",
    darkSrc: "/logos/vendra-dark.svg",
    alt: "Vendra",
    href: "https://store-v1-seven.vercel.app/",
  },
];

export default function Logos() {
  return (
    <div style={{ height: "200px", position: "relative", overflow: "hidden" }}>
      {/* Basic horizontal loop */}
      <LogoLoop
        logos={imageLogos}
        speed={100}
        direction="left"
        logoHeight={60}
        gap={60}
        hoverSpeed={10}
        scaleOnHover
        fadeOut
        ariaLabel="Technology partners"
      />

      {/* Vertical loop with deceleration on hover */}
      <LogoLoop logos={imageLogos} />
    </div>
  );
}
