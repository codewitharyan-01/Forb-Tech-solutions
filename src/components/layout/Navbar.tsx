"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/content/siteConfig";
import {
  Menu,
  X,
  ArrowRight,
  MessageCircle,
  Phone,
  Globe,
  MapPin,
  Briefcase,
  CreditCard,
  Layers,
  Info,
  BookOpen,
  Mail,
} from "lucide-react";

const primaryLinks = [
  { label: "Services", href: "/services", icon: Globe },
  { label: "Work", href: "/work", icon: Briefcase },
  { label: "Pricing", href: "/pricing", icon: CreditCard },
  { label: "Process", href: "/process", icon: Layers },
  { label: "About", href: "/about", icon: Info },
  { label: "Blog", href: "/blog", icon: BookOpen },
  { label: "Contact", href: "/contact", icon: Mail },
];

const serviceLinks = [
  { label: "Website Development", href: "/services/website-development" },
  { label: "Google Maps & Local SEO", href: "/services/google-business-profile" },
  { label: "AI Agents & Automation", href: "/services/ai-automation" },
  { label: "WhatsApp Store & Catalog", href: "/services/ecommerce" },
  { label: "App & Web Portals", href: "/services/app-development" },
  { label: "IT Support & Cloud", href: "/services/it-support" },
  { label: "UI / UX Design", href: "/services/ui-ux-design" },
];

export function Navbar() {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [thumbStyle, setThumbStyle] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const navRailRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Scroll progress hairline (passive listener + rAF throttled)
  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Sliding white active thumb inside nav pill rail
  useEffect(() => {
    const updateThumb = () => {
      const activeLink = primaryLinks.find(
        (link) => pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
      );
      const el = activeLink ? itemRefs.current[activeLink.href] : null;
      if (!el) {
        setThumbStyle((prev) => ({ ...prev, visible: false }));
        return;
      }
      setThumbStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
        visible: true,
      });
    };

    updateThumb();
    window.addEventListener("resize", updateThumb, { passive: true });
    return () => window.removeEventListener("resize", updateThumb);
  }, [pathname]);

  // Lock body scroll & Escape key when mobile bottom sheet is open
  useEffect(() => {
    if (!sheetOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sheetOpen]);

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappPrefill
  )}`;

  return (
    <>
      <div className="sticky top-0 z-40 w-full pt-3 sm:pt-3.5 pb-1 pointer-events-none">
        <header className="lg-container pointer-events-auto">
          <div className="glass-header-bar relative h-[50px] sm:h-[54px] px-2 sm:px-2.5 flex items-center justify-between gap-2 overflow-x-clip">
            {/* Left: Brand Pill inside Recessed Tray */}
            <div className="nav-brand-tray shrink-0">
              <div className="glass-pill-white pl-1 pr-2 py-0.5 flex items-center">
                <Logo />
              </div>
            </div>

            {/* Center: Pill-group navigation with sliding white active thumb */}
            <nav
              aria-label="Main Navigation"
              className="hidden min-[981px]:flex items-center glass-tray-pill p-1"
            >
              <div ref={navRailRef} className="relative flex items-center gap-0.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-0 glass-pill-white transition-transform duration-300"
                  style={{
                    width: `${thumbStyle.width}px`,
                    transform: `translateX(${thumbStyle.left}px)`,
                    opacity: thumbStyle.visible ? 1 : 0,
                    transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
                  }}
                />
                {primaryLinks.map((link) => {
                  const isActive =
                    pathname === link.href ||
                    (link.href !== "/" && pathname.startsWith(link.href));
                  return (
                    <Link
                      key={link.href}
                      ref={(node) => {
                        itemRefs.current[link.href] = node;
                      }}
                      href={link.href}
                      className={`lg-tap relative z-10 px-3.5 py-1.5 rounded-full text-[0.79rem] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors ${isActive
                          ? "text-[#0d1220]"
                          : "text-[#374157] hover:text-[#0d1220]"
                        }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Right: Action Pill Buttons (WhatsApp + Quote CTA) & Mobile Menu */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lg-tap hidden sm:inline-flex items-center gap-1.5 glass-pill-white px-3.5 min-h-[36px] text-[0.76rem] font-semibold text-[#0b7a5d] whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#0fa37c]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <Link
                href="/contact"
                className="lg-tap inline-flex items-center gap-1.5 glass-pill-dark px-3.5 sm:px-4 min-h-[36px] text-[0.76rem] sm:text-[0.79rem] font-semibold whitespace-nowrap group"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                className="lg-tap min-[981px]:hidden inline-flex items-center gap-1.5 glass-pill-white px-3 min-h-[36px] text-[0.78rem] font-semibold text-[#0d1220] cursor-pointer"
                aria-label="Open navigation menu"
                aria-expanded={sheetOpen}
                aria-controls="mobile-nav-sheet"
              >
                <Menu className="w-4 h-4" aria-hidden="true" />
                <span className="hidden min-[400px]:inline">Menu</span>
              </button>
            </div>

            {/* 2px Gradient Scroll-Progress Hairline along bottom edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-5 right-5 bottom-0 h-[2px] rounded-full overflow-hidden"
            >
              <div
                className="h-full w-full origin-left"
                style={{
                  transform: `scaleX(${progress})`,
                  background:
                    "linear-gradient(90deg, #0071e3 0%, #5e5ce6 45%, #0fa37c 80%, #d97706 100%)",
                }}
              />
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Bottom Glass Sheet Drawer (replaces floating bottom tab dock) */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 min-[981px]:hidden flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          id="mobile-nav-sheet"
          aria-label="Navigation menu"
        >
          {/* Scrim */}
          <div
            className="fixed inset-0 bg-[#0d1220]/30 backdrop-blur-[6px]"
            onClick={() => setSheetOpen(false)}
          />

          {/* Bottom Glass Sheet */}
          <div className="lg-sheet-up relative z-10 w-full max-w-lg mx-2 mb-2 rounded-[30px] glass-sheet-surface p-4 pb-[max(1.1rem,env(safe-area-inset-bottom))] max-h-[86vh] overflow-y-auto">
            {/* Sheet grabber */}
            <div className="w-10 h-1 rounded-full bg-[#0d1220]/15 mx-auto mb-3.5" aria-hidden="true" />

            <div className="flex items-center justify-between px-1 mb-3">
              <div className="nav-brand-tray">
                <div className="glass-pill-white pl-1 pr-2 py-0.5 flex items-center">
                  <Logo />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close navigation menu"
                className="lg-tap w-11 h-11 rounded-full glass-pill-white flex items-center justify-center text-[#0d1220] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Primary Nav Pill Grid inside Recessed Tray */}
            <div className="glass-tray mb-3">
              <div className="grid grid-cols-2 gap-2">
                {primaryLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive =
                    pathname === link.href ||
                    (link.href !== "/" && pathname.startsWith(link.href));
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setSheetOpen(false)}
                      className={`lg-tap flex items-center gap-2.5 px-3.5 min-h-[44px] rounded-[18px] text-[0.86rem] font-semibold ${isActive
                          ? "glass-pill-dark text-white"
                          : "glass-pill-white text-[#0d1220]"
                        }`}
                    >
                      <Icon className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
                      <span className="truncate">{link.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Quick Service Links */}
            <div className="glass-tray mb-3">
              <div className="flex items-center gap-1.5 px-2 pt-0.5 pb-2">
                <MapPin className="w-3.5 h-3.5 text-[#0071e3]" aria-hidden="true" />
                <span className="lg-kicker">Core Services</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {serviceLinks.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setSheetOpen(false)}
                    className="lg-tap px-3 py-2 min-h-[38px] inline-flex items-center rounded-full bg-white/75 border border-white/90 text-[0.76rem] font-semibold text-[#374157]"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Bottom Contact Action Pills */}
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${siteConfig.phone}`}
                className="lg-tap inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-full glass-pill-white text-[#0d1220] text-[0.84rem] font-semibold"
              >
                <Phone className="w-4 h-4 text-[#0071e3]" aria-hidden="true" />
                <span>Call Aryan</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lg-tap inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-full glass-pill-accent text-white text-[0.84rem] font-semibold"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
