"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

export interface StaggeredMenuItem {
  label: string;
  link: string;
  ariaLabel?: string;
  badge?: string | number;
}

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuProps {
  position?: "left" | "right";
  colors?: string[];
  items: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  closeOnClickAway?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  footerSlot?: React.ReactNode;
  className?: string;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function StaggeredMenu({
  position = "right",
  colors = ["#1e8262", "#14634a"],
  items,
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = false,
  closeOnClickAway = true,
  ctaLabel = "Let's talk",
  ctaHref = "/contact",
  footerSlot,
  className = "",
  onMenuOpen,
  onMenuClose,
}: StaggeredMenuProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const openRef = useRef(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const preLayersRef = useRef<HTMLDivElement>(null);
  const preLayerElsRef = useRef<HTMLElement[]>([]);
  const plusHRef = useRef<HTMLSpanElement>(null);
  const plusVRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const textInnerRef = useRef<HTMLSpanElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Timeline | null>(null);

  const offscreen = position === "left" ? -100 : 100;

  // Initial offscreen setup
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      const backdrop = backdropRef.current;

      if (!panel) return;

      const preLayers = preContainer
        ? (Array.from(
            preContainer.querySelectorAll<HTMLElement>(".sm-prelayer"),
          ) as HTMLElement[])
        : [];
      preLayerElsRef.current = preLayers;

      gsap.set([panel, ...preLayers], { xPercent: offscreen });
      if (backdrop) gsap.set(backdrop, { autoAlpha: 0 });
      if (plusHRef.current)
        gsap.set(plusHRef.current, { transformOrigin: "50% 50%", rotate: 0 });
      if (iconRef.current)
        gsap.set(iconRef.current, { transformOrigin: "50% 50%", rotate: 0 });
      if (textInnerRef.current) gsap.set(textInnerRef.current, { yPercent: 0 });
    });

    return () => ctx.revert();
  }, [offscreen]);

  const playOpen = useCallback(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    closeTweenRef.current?.kill();
    openTlRef.current?.kill();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const itemEls = Array.from(
      panel.querySelectorAll<HTMLElement>(".sm-panel-itemLabel"),
    );
    const socialTitle = panel.querySelector<HTMLElement>(".sm-socials-title");
    const socialLinks = Array.from(
      panel.querySelectorAll<HTMLElement>(".sm-socials-link"),
    );
    const footerBlock = panel.querySelector<HTMLElement>(".sm-panel-footer");

    if (prefersReduced) {
      gsap.set([panel, ...layers], { xPercent: 0 });
      if (backdrop) gsap.set(backdrop, { autoAlpha: 1 });
      if (itemEls.length) gsap.set(itemEls, { yPercent: 0, rotate: 0 });
      if (socialTitle) gsap.set(socialTitle, { opacity: 1 });
      if (socialLinks.length) gsap.set(socialLinks, { y: 0, opacity: 1 });
      if (footerBlock) gsap.set(footerBlock, { y: 0, opacity: 1 });
      if (iconRef.current) gsap.set(iconRef.current, { rotate: 45 });
      if (textInnerRef.current)
        gsap.set(textInnerRef.current, { yPercent: -50 });
      return;
    }

    gsap.set(itemEls, { yPercent: 125, rotate: 6 });
    if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
    if (socialLinks.length) gsap.set(socialLinks, { y: 18, opacity: 0 });
    if (footerBlock) gsap.set(footerBlock, { y: 18, opacity: 0 });

    const tl = gsap.timeline();

    // Backdrop fade
    if (backdrop) {
      tl.to(backdrop, { autoAlpha: 1, duration: 0.35, ease: "power2.out" }, 0);
    }

    // Staggered color pre-layers sweep in
    layers.forEach((layer, idx) => {
      tl.fromTo(
        layer,
        { xPercent: offscreen },
        { xPercent: 0, duration: 0.48, ease: "power4.out" },
        idx * 0.07,
      );
    });

    // Main panel sweeps in right behind the pre-layers
    const panelStart = layers.length ? (layers.length - 1) * 0.07 + 0.08 : 0;
    tl.fromTo(
      panel,
      { xPercent: offscreen },
      { xPercent: 0, duration: 0.58, ease: "power4.out" },
      panelStart,
    );

    // Toggle icon rotates + -> x and label slides Menu -> Close
    if (iconRef.current) {
      tl.to(
        iconRef.current,
        { rotate: 225, duration: 0.65, ease: "power4.out" },
        0,
      );
    }
    if (textInnerRef.current) {
      tl.to(
        textInnerRef.current,
        { yPercent: -50, duration: 0.45, ease: "power4.out" },
        0,
      );
    }

    // Staggered rising menu labels
    const itemsStart = panelStart + 0.14;
    if (itemEls.length) {
      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.72,
          ease: "power4.out",
          stagger: 0.075,
        },
        itemsStart,
      );
    }

    // Socials & footer stagger in
    const footerStart = itemsStart + 0.24;
    if (socialTitle) {
      tl.to(
        socialTitle,
        { opacity: 1, duration: 0.35, ease: "power2.out" },
        footerStart,
      );
    }
    if (socialLinks.length) {
      tl.to(
        socialLinks,
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: "power3.out",
          stagger: 0.06,
        },
        footerStart + 0.04,
      );
    }
    if (footerBlock) {
      tl.to(
        footerBlock,
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
        footerStart + 0.12,
      );
    }

    openTlRef.current = tl;
  }, [offscreen]);

  const playClose = useCallback(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    openTlRef.current?.kill();
    closeTweenRef.current?.kill();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set([panel, ...layers], { xPercent: offscreen });
      if (backdrop) gsap.set(backdrop, { autoAlpha: 0 });
      if (iconRef.current) gsap.set(iconRef.current, { rotate: 0 });
      if (textInnerRef.current) gsap.set(textInnerRef.current, { yPercent: 0 });
      setIsVisible(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (!openRef.current) setIsVisible(false);
      },
    });

    // Panel and pre-layers exit swiftly (exit faster than enter)
    tl.to(
      [panel, ...layers.slice().reverse()],
      {
        xPercent: offscreen,
        duration: 0.32,
        ease: "power3.in",
        stagger: 0.035,
      },
      0,
    );

    if (backdrop) {
      tl.to(backdrop, { autoAlpha: 0, duration: 0.28, ease: "power2.in" }, 0.04);
    }

    if (iconRef.current) {
      tl.to(
        iconRef.current,
        { rotate: 0, duration: 0.35, ease: "power3.inOut" },
        0,
      );
    }

    if (textInnerRef.current) {
      tl.to(
        textInnerRef.current,
        { yPercent: 0, duration: 0.35, ease: "power3.out" },
        0,
      );
    }

    closeTweenRef.current = tl;
  }, [offscreen]);

  const closeMenu = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    playClose();
    onMenuClose?.();
  }, [playClose, onMenuClose]);

  const toggleMenu = useCallback(() => {
    const next = !openRef.current;
    openRef.current = next;
    setOpen(next);
    if (next) {
      setIsVisible(true);
      playOpen();
      onMenuOpen?.();
    } else {
      playClose();
      onMenuClose?.();
    }
  }, [playOpen, playClose, onMenuOpen, onMenuClose]);

  // Close on Escape key & lock body scroll when open
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeMenu]);

  // Close automatically on route navigation
  useEffect(() => {
    if (openRef.current) {
      closeMenu();
    }
  }, [pathname, closeMenu]);

  const anchorClass = position === "left" ? "left-0" : "right-0";
  const borderClass = position === "left" ? "border-r" : "border-l";

  return (
    <div className={`relative ${className}`}>
      {/* Animated Menu / Close Toggle Button */}
      <button
        ref={toggleBtnRef}
        type="button"
        onClick={toggleMenu}
        aria-expanded={open}
        aria-controls="nxt-staggered-menu-panel"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className={`relative z-[120] inline-flex items-center gap-2.5 h-11 px-4 rounded-full border backdrop-blur-md text-sm font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          open
            ? "bg-foreground text-background border-foreground"
            : "bg-secondary/90 text-foreground border-border/60 hover:bg-secondary"
        }`}
      >
        <span className="relative inline-block h-[1.15em] overflow-hidden leading-[1.15]">
          <span
            ref={textInnerRef}
            className="flex flex-col will-change-transform"
          >
            <span className="block h-[1.15em]">Menu</span>
            <span className="block h-[1.15em]" aria-hidden="true">
              Close
            </span>
          </span>
        </span>

        <span
          ref={iconRef}
          aria-hidden="true"
          className="relative inline-flex items-center justify-center w-3.5 h-3.5 will-change-transform"
        >
          <span
            ref={plusHRef}
            className="absolute w-full h-[1.75px] rounded-full bg-current"
          />
          <span
            ref={plusVRef}
            className="absolute w-full h-[1.75px] rounded-full bg-current rotate-90"
          />
        </span>
      </button>

      {/* Overlay Wrapper: stays visibility:hidden on SSR and when closed to prevent any load flash */}
      <div className={isVisible ? "visible" : "invisible"}>
        {/* Dimmed Backdrop */}
        <div
          ref={backdropRef}
          onClick={closeOnClickAway ? closeMenu : undefined}
          aria-hidden={!open}
          className={`fixed inset-0 z-[100] bg-black/50 backdrop-blur-[2px] ${
            open ? "pointer-events-auto" : "pointer-events-none"
          }`}
        />

        {/* Staggered Color Pre-Layers */}
        <div
          ref={preLayersRef}
          aria-hidden="true"
          className={`fixed top-0 bottom-0 ${anchorClass} z-[105] w-full sm:w-[420px] pointer-events-none overflow-hidden`}
        >
          {colors.slice(0, 3).map((color, idx) => (
            <div
              key={`${color}-${idx}`}
              style={{ backgroundColor: color }}
              className="sm-prelayer absolute inset-0 will-change-transform"
            />
          ))}
        </div>

        {/* Main Sliding Menu Panel */}
        <aside
          id="nxt-staggered-menu-panel"
          ref={panelRef}
          aria-hidden={!open}
          aria-label="Mobile navigation"
          className={`fixed top-0 bottom-0 ${anchorClass} z-[110] w-full sm:w-[420px] bg-background ${borderClass} border-border shadow-2xl flex flex-col justify-between px-7 pt-24 pb-8 overflow-y-auto will-change-transform ${
            open ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
        {/* Primary Navigation Links */}
        <nav className="flex flex-col gap-3">
          <ul className="flex flex-col gap-2">
            {items.map((item, idx) => {
              const isActive =
                item.link === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.link);

              return (
                <li key={item.link} className="overflow-hidden">
                  <Link
                    href={item.link}
                    aria-label={item.ariaLabel || item.label}
                    tabIndex={open ? 0 : -1}
                    onClick={closeMenu}
                    className={`group inline-flex items-baseline gap-3 py-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md ${
                      isActive
                        ? "text-accent"
                        : "text-foreground hover:text-accent"
                    }`}
                  >
                    <span className="sm-panel-itemLabel inline-flex items-baseline gap-2.5 text-4xl sm:text-[2.75rem] font-fraunces font-semibold tracking-[-0.03em] leading-[1.12] will-change-transform">
                      <span>{item.label}</span>
                      {displayItemNumbering && (
                        <sup className="text-xs font-sans font-medium text-accent/80 -top-4">
                          0{idx + 1}
                        </sup>
                      )}
                      {item.badge !== undefined && (
                        <span className="text-xs font-sans font-medium px-2 py-0.5 rounded-full bg-secondary text-muted-foreground self-center">
                          {item.badge}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Socials, Theme Toggle & CTA */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col gap-6">
          {displaySocials && socialItems.length > 0 && (
            <div className="space-y-3">
              <p className="sm-socials-title text-xs font-medium text-muted-foreground">
                Socials
              </p>
              <div className="flex flex-wrap items-center gap-5">
                {socialItems.map((social) => (
                  <a
                    key={social.label}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={open ? 0 : -1}
                    className="sm-socials-link text-sm font-medium text-foreground hover:text-accent transition-colors py-1"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="sm-panel-footer flex flex-col gap-4">
            {footerSlot}

            <Link
              href={ctaHref}
              tabIndex={open ? 0 : -1}
              onClick={closeMenu}
              className="inline-flex items-center justify-center gap-2 text-sm font-medium px-6 py-3.5 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 active:scale-[0.98] transition-all shadow-sm cursor-pointer"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </aside>
      </div>
    </div>
  );
}
