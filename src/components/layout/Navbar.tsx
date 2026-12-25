"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/content/siteConfig";
import {
  Menu,
  X,
  ArrowUpRight,
  MessageCircle,
  Phone,
  Globe,
  Briefcase,
  CreditCard,
  Layers,
  Info,
  Mail,
} from "lucide-react";

const primaryNav = [
  { label: "Services", href: "/services", icon: Globe },
  { label: "Work", href: "/work", icon: Briefcase },
  { label: "Pricing", href: "/pricing", icon: CreditCard },
  { label: "Process", href: "/process", icon: Layers },
  { label: "About", href: "/about", icon: Info },
  { label: "Contact", href: "/contact", icon: Mail },
];

const quickTags = [
  { label: "Websites", href: "/services/website-development" },
  { label: "Mobile Apps", href: "/services/app-development" },
  { label: "Maps SEO", href: "/services/google-business-profile" },
  { label: "AI Bots", href: "/services/ai-automation" },
  { label: "E-Commerce", href: "/services/ecommerce" },
  { label: "Cloud IT", href: "/services/it-support" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [elevated, setElevated] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY || document.documentElement.scrollTop;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setElevated(y > 20);
        setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappPrefill
  )}`;

  return (
    <>
      <div className="sticky top-0 z-40 w-full pt-2 pb-1 pointer-events-none">
        <header className="lg-container pointer-events-auto">
          <div
            className={`glass-header-bar relative h-[52px] px-2 sm:px-2.5 flex items-center justify-between gap-2 transition-transform duration-200 ${
              elevated ? "translate-y-0" : ""
            }`}
          >
            {/* Left: Brand inside recessed tray */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="nav-brand-tray">
                <div className="glass-pill-white pl-1.5 pr-2.5 py-0.5 flex items-center">
                  <Logo />
                </div>
              </div>
              <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0fa37c]/10 border border-[#0fa37c]/20 text-[0.68rem] font-bold text-[#0b7a5d]">
                <span className="lg-live-dot" aria-hidden="true" />
                <span>Available</span>
              </span>
            </div>

            {/* Center: Floating Segmented Pill Dock */}
            <nav
              aria-label="Primary Navigation"
              className="hidden min-[960px]:flex items-center glass-tray-pill p-[3px] gap-0.5"
            >
              {primaryNav.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`lg-tap px-3.5 py-1.5 rounded-full text-[0.78rem] font-bold whitespace-nowrap transition-colors ${
                      isActive
                        ? "glass-pill-dark text-white"
                        : "text-[#374157] hover:text-[#0d1220] hover:bg-white/65"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Crisp Action Controls */}
            <div className="flex items-center gap-1.5 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="lg-tap hidden sm:inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-full glass-pill-white text-[0.76rem] font-bold text-[#0b7a5d]"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#0fa37c]" aria-hidden="true" />
                <span className="hidden lg:inline">Chat</span>
              </a>

              <Link
                href="/contact"
                className="lg-tap group inline-flex items-center gap-1 h-9 px-3.5 sm:px-4 rounded-full glass-pill-dark text-[0.76rem] font-bold text-white whitespace-nowrap"
              >
                <span>Start Build</span>
                <ArrowUpRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={open}
                className="lg-tap min-[960px]:hidden inline-flex items-center justify-center w-9 h-9 rounded-full glass-pill-white text-[#0d1220] cursor-pointer"
              >
                <Menu className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Scroll Progress Hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-5 right-5 bottom-0 h-[2px] rounded-full overflow-hidden"
            >
              <div
                className="h-full w-full origin-left"
                style={{
                  transform: `scaleX(${progress})`,
                  background:
                    "linear-gradient(90deg, #0071e3 0%, #5e5ce6 45%, #0fa37c 85%, #d97706 100%)",
                }}
              />
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Bottom Sheet */}
      {open && (
        <div
          className="fixed inset-0 z-50 min-[960px]:hidden flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#0d1220]/35 backdrop-blur-[6px]"
            onClick={() => setOpen(false)}
          />
          <div className="lg-sheet-up relative z-10 w-full max-w-lg mx-2 mb-2 rounded-[26px] glass-sheet-surface p-3.5 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="w-9 h-1 rounded-full bg-[#0d1220]/15 mx-auto mb-3" aria-hidden="true" />
            <div className="flex items-center justify-between mb-2.5 px-0.5">
              <div className="nav-brand-tray">
                <div className="glass-pill-white pl-1.5 pr-2.5 py-0.5 flex items-center">
                  <Logo />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="lg-tap w-10 h-10 rounded-full glass-pill-white flex items-center justify-center text-[#0d1220] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="glass-tray mb-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                {primaryNav.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`lg-tap flex items-center gap-2 px-3 min-h-[44px] rounded-[14px] text-[0.83rem] font-semibold ${
                        active ? "glass-pill-dark text-white" : "glass-pill-white text-[#0d1220]"
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="glass-tray mb-2.5">
              <div className="flex flex-wrap gap-1.5">
                {quickTags.map((tag) => (
                  <Link
                    key={tag.href}
                    href={tag.href}
                    onClick={() => setOpen(false)}
                    className="lg-tap px-3 py-1.5 rounded-full bg-white/85 border border-white text-[0.74rem] font-semibold text-[#374157]"
                  >
                    {tag.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${siteConfig.phone}`}
                className="lg-tap inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full glass-pill-white text-[#0d1220] text-[0.82rem] font-bold"
              >
                <Phone className="w-4 h-4 text-[#0071e3]" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lg-tap inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full glass-pill-accent text-white text-[0.82rem] font-bold"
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
