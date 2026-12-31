"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useGetCaseStudies } from "@/hooks/useCaseStudies";
import { servicesData } from "@/data/services";
import { ThemeToggle } from "./ThemeToggle";
import StaggeredMenu, {
  type StaggeredMenuItem,
  type StaggeredMenuSocialItem,
} from "../StaggeredMenu";

const MOBILE_NAV_ITEMS: StaggeredMenuItem[] = [
  { label: "Home", link: "/", ariaLabel: "Go to NXT Home" },
  {
    label: "Services",
    link: "/services",
    ariaLabel: "Explore NXT Services",
    badge: servicesData.length,
  },
  { label: "Work", link: "/work", ariaLabel: "View NXT Work" },
  { label: "About", link: "/about", ariaLabel: "About NXT Studio" },
  { label: "Blog", link: "/blogs", ariaLabel: "Read NXT Blog" },
  { label: "Contact", link: "/contact", ariaLabel: "Contact NXT Studio" },
];

const MOBILE_SOCIAL_ITEMS: StaggeredMenuSocialItem[] = [
  { label: "X / Twitter", link: "https://x.com/Pharez_Oye" },
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/pharez-oyelade-b90263312",
  },
  { label: "GitHub", link: "https://github.com/Pharez-Oyelade" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hasOpenedWork, setHasOpenedWork] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { data: selectedWorks } = useGetCaseStudies(
    true,
    4,
    "published",
    hasOpenedWork,
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 24;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on mouse leave
  const handleMouseLeave = () => setActiveDropdown(null);

  return (
    <header className="fixed top-6 left-0 right-0 z-99 px-6 pointer-events-none">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo Wordmark (frosted glass pill appears cleanly on scroll without shifting text) */}
        <Link
          href="/"
          className={`relative z-[120] -ml-3.5 px-3.5 py-1.5 rounded-full text-2xl font-fraunces font-bold tracking-tight text-foreground pointer-events-auto border transition-all duration-300 hover:opacity-85 ${
            isScrolled
              ? "nav-glass"
              : "bg-transparent border-transparent shadow-none"
          }`}
          onMouseEnter={handleMouseLeave}
        >
          NXT.
        </Link>

        {/* Desktop Navigation */}
        <div
          className="hidden md:flex relative pointer-events-auto"
          onMouseLeave={handleMouseLeave}
        >
          {/* Main Glassy Nav Pill */}
          <nav className="nav-glass flex items-center gap-1 lg:gap-1.5 p-1.5 rounded-full border relative z-20">
            <div onMouseEnter={handleMouseLeave}>
              <Link
                href="/"
                className={`text-sm font-medium px-3.5 lg:px-4 py-2 rounded-full transition-all duration-200 ${
                  pathname === "/"
                    ? "text-foreground bg-foreground/10 dark:bg-white/15"
                    : "text-foreground/80 hover:text-foreground hover:bg-foreground/10 dark:hover:bg-white/15"
                }`}
              >
                Home
              </Link>
            </div>
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("services")}
            >
              <Link
                href="/services"
                className={`text-sm font-medium px-3.5 lg:px-4 py-2 rounded-full flex items-center gap-1.5 transition-all duration-200 ${
                  pathname.startsWith("/services")
                    ? "text-foreground bg-foreground/10 dark:bg-white/15"
                    : "text-foreground/80 hover:text-foreground hover:bg-foreground/10 dark:hover:bg-white/15"
                }`}
              >
                Services
                <span className="bg-foreground/10 dark:bg-white/15 text-foreground text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                  {servicesData.length}
                </span>
              </Link>
            </div>
            <div
              className="relative"
              onMouseEnter={() => {
                setHasOpenedWork(true);
                setActiveDropdown("work");
              }}
            >
              <Link
                href="/work"
                className={`text-sm font-medium px-3.5 lg:px-4 py-2 rounded-full transition-all duration-200 ${
                  pathname.startsWith("/work") ||
                  pathname.startsWith("/case-studies")
                    ? "text-foreground bg-foreground/10 dark:bg-white/15"
                    : "text-foreground/80 hover:text-foreground hover:bg-foreground/10 dark:hover:bg-white/15"
                }`}
              >
                Work
              </Link>
            </div>
            <div onMouseEnter={handleMouseLeave}>
              <Link
                href="/about"
                className={`text-sm font-medium px-3.5 lg:px-4 py-2 rounded-full transition-all duration-200 ${
                  pathname === "/about"
                    ? "text-foreground bg-foreground/10 dark:bg-white/15"
                    : "text-foreground/80 hover:text-foreground hover:bg-foreground/10 dark:hover:bg-white/15"
                }`}
              >
                About
              </Link>
            </div>
            <div onMouseEnter={handleMouseLeave}>
              <Link
                href="/contact"
                className={`text-sm font-medium px-3.5 lg:px-4 py-2 rounded-full transition-all duration-200 ${
                  pathname === "/contact"
                    ? "text-foreground bg-foreground/10 dark:bg-white/15"
                    : "text-foreground/80 hover:text-foreground hover:bg-foreground/10 dark:hover:bg-white/15"
                }`}
              >
                Contact
              </Link>
            </div>
            <div className="w-px h-4 bg-border/80 mx-0.5" />
            <div onMouseEnter={handleMouseLeave} className="flex items-center">
              <ThemeToggle />
            </div>
          </nav>

          {/* Mega Menus Background Plate */}
          <div
            className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 transition-all duration-300 ease-out origin-top z-10 w-max max-w-[calc(100vw-3rem)] md:max-w-[800px]
              ${activeDropdown ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible pointer-events-none"}
            `}
          >
            <div className="bg-background/95 backdrop-blur-xl border border-border shadow-2xl rounded-3xl p-6 min-w-[300px] md:min-w-[600px] w-full overflow-hidden relative">
              {/* Services Mega Menu */}
              {activeDropdown === "services" && (
                <div className="flex gap-8 animate-in fade-in zoom-in-95 duration-200">
                  <div className="flex-1 flex flex-col gap-6">
                    {servicesData.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group block p-3 -m-3 rounded-xl hover:bg-accent/5 transition-all duration-300"
                      >
                        <h4 className="text-base font-semibold group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 flex items-center gap-2">
                          {service.name}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1 group-hover:translate-x-1 transition-all duration-300">
                          {service.subtitle}
                        </p>
                      </Link>
                    ))}
                  </div>

                  <div className="w-64 bg-sidebar/50 rounded-2xl p-5 border border-border/50 flex flex-col justify-between shrink-0">
                    <div>
                      <h4 className="font-semibold text-lg mb-2">
                        View all Services
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Discover how our comprehensive approach can elevate your
                        brand.
                      </p>
                    </div>

                    <Link
                      href="/services"
                      className="mt-6 w-full aspect-video relative rounded-xl overflow-hidden group block"
                    >
                      <Image
                        src="/images/services/strategy-editorial.jpg"
                        alt="All Services"
                        fill
                        sizes="256px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    </Link>
                  </div>
                </div>
              )}

              {/* Work Mega Menu */}
              {activeDropdown === "work" && (
                <div className="flex gap-8 animate-in fade-in zoom-in-95 duration-200">
                  <div className="flex-1 flex flex-col gap-6">
                    {selectedWorks && selectedWorks.length > 0 ? (
                      selectedWorks.map((work: any) => (
                        <Link
                          key={work.slug}
                          href={`/case-studies/${work.slug}`}
                          className="group block p-3 -m-3 rounded-xl hover:bg-accent/5 transition-all duration-300"
                        >
                          <h4 className="text-base font-semibold group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 flex items-center gap-2">
                            {work.title}
                          </h4>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-1 group-hover:translate-x-1 transition-all duration-300">
                            {work.description || "View case study details"}
                          </p>
                        </Link>
                      ))
                    ) : (
                      <div className="text-sm text-muted-foreground italic h-full flex items-center">
                        No selected works available yet.
                      </div>
                    )}
                  </div>

                  <div className="w-64 bg-sidebar/50 rounded-2xl p-5 border border-border/50 flex flex-col justify-between shrink-0">
                    <div>
                      <h4 className="font-semibold text-lg mb-2">
                        View all Work
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Check out all the exceptional case studies we&apos;ve
                        delivered.
                      </p>
                    </div>

                    <Link
                      href="/work"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                      Browse full portfolio
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* CTA Button & Mobile Staggered Menu */}
        <div
          className="flex items-center gap-2 pointer-events-auto"
          onMouseEnter={handleMouseLeave}
        >
          <Link
            href="/contact"
            className="nav-glass nav-glass-interactive hidden md:flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-full border text-foreground transition-all duration-200 cursor-pointer"
          >
            Let&apos;s talk
            <ArrowRight className="w-4 h-4" />
          </Link>

          <div className="md:hidden">
            <StaggeredMenu
              position="right"
              colors={["#1e8262", "#14634a"]}
              items={MOBILE_NAV_ITEMS}
              socialItems={MOBILE_SOCIAL_ITEMS}
              displaySocials
              closeOnClickAway
              ctaLabel="Let's talk"
              ctaHref="/contact"
              footerSlot={
                <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-secondary/40 border border-border/60">
                  <span className="text-sm font-medium text-foreground">
                    Appearance
                  </span>
                  <ThemeToggle />
                </div>
              }
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
