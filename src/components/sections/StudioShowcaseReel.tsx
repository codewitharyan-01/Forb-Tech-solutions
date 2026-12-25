"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Play, Pause, ArrowRight, Layers, Cpu, Smartphone, Video } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ParallaxLayer } from "@/components/ui/ParallaxLayer";

interface ReelSlide {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  metricLabel: string;
  metricValue: string;
  href: string;
  cta: string;
  accent: string;
  icon: React.ReactNode;
}

const slides: ReelSlide[] = [
  {
    id: "web-studio",
    num: "01",
    title: "Liquid Glass Web & SaaS Engineering",
    subtitle:
      "Production web platforms, dashboards, and high-conversion company storefronts built on Next.js 16 with sub-2s mobile load times and zero template bloat.",
    metricLabel: "Edge Performance",
    metricValue: "99 / 100",
    href: "/services/website-development",
    cta: "Explore Web Engineering",
    accent: "#0071e3",
    icon: <Layers className="w-4 h-4" aria-hidden="true" />,
  },
  {
    id: "ecosystem-cloud",
    num: "02",
    title: "Connected Cloud, Maps SEO & AI Automation",
    subtitle:
      "Unified IT ecosystem linking cloud infrastructure, Google Business Profile top 3-pack ranking, and 24/7 WhatsApp AI workflow automation.",
    metricLabel: "Uptime SLA",
    metricValue: "99.9%",
    href: "/services/ai-automation",
    cta: "Explore AI & Cloud Ops",
    accent: "#5e5ce6",
    icon: <Cpu className="w-4 h-4" aria-hidden="true" />,
  },
  {
    id: "mobile-craft",
    num: "03",
    title: "Cross-Platform Mobile Apps & B2B Portals",
    subtitle:
      "Custom Android, iOS, and internal operations portals replacing messy spreadsheets with OTP logins, live order pipelines, and full code handover.",
    metricLabel: "Ownership",
    metricValue: "100%",
    href: "/services/app-development",
    cta: "Explore App Systems",
    accent: "#0fa37c",
    icon: <Smartphone className="w-4 h-4" aria-hidden="true" />,
  },
];

export function StudioShowcaseReel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const durationMs = 5200;
    const stepMs = 100;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (stepMs / durationMs) * 100;
        if (next >= 100) {
          setActiveIndex((idx) => (idx + 1) % slides.length);
          return 0;
        }
        return next;
      });
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const selectSlide = (idx: number) => {
    setActiveIndex(idx);
    setProgress(0);
  };

  const current = slides[activeIndex];

  return (
    <section className="py-5 sm:py-6">
      <div className="lg-container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="02 · Services Video Studio"
            accentColor="#0071e3"
            title="Engineering in motion. Built like an enterprise practice."
            subhead="Live background showcase of ForbTech's web platforms, cloud architecture, Google Maps systems, and mobile apps."
            rightSlot={
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause showcase video" : "Play showcase video"}
                className="lg-tap inline-flex items-center gap-2 glass-pill-white px-4 min-h-[40px] text-[0.8rem] font-bold text-[#0d1220] cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#0071e3]" aria-hidden="true" />
                    <span>Pause Video</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#0fa37c]" aria-hidden="true" />
                    <span>Play Video</span>
                  </>
                )}
              </button>
            }
          />
        </ScrollReveal>

        <ScrollReveal delay={80}>
          {/* Ambient Video Background Container (Homepage Div Only) */}
          <div className="glass-tray relative overflow-hidden p-3 sm:p-5">
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              poster="/images/hero-studio-glass.jpg"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-85 pointer-events-none select-none"
            >
              <source src="/videos/forbtech-services-bg.mp4" type="video/mp4" />
            </video>

            {/* Soft luminous light veil so foreground glass cards stay crisp */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, rgba(238,243,251,0.34) 0%, rgba(233,241,252,0.22) 55%, rgba(238,243,251,0.44) 100%)",
              }}
            />

            <div className="relative z-10 bento-grid-main items-stretch">
              {/* Left Floating Video HUD + Chapter Scrubber */}
              <ParallaxLayer speed={0.04} className="flex flex-col justify-between gap-4 min-h-[260px] sm:min-h-[340px] p-2 sm:p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-white shadow-sm text-[0.72rem] font-extrabold text-[#0d1220]">
                    <Video className="w-3.5 h-3.5 text-[#0071e3]" aria-hidden="true" />
                    <span>ForbTech Services Reel &bull; Chapter {current.num}</span>
                  </span>

                  <span className="px-3.5 py-1.5 rounded-full bg-[#0d1220]/88 text-white text-[0.72rem] font-bold tabular-nums">
                    {current.metricLabel}: {current.metricValue}
                  </span>
                </div>

                {/* Progress Timeline Scrubber inside frosted pill tray */}
                <div className="glass-card-opaque p-3 sm:p-3.5 grid grid-cols-3 gap-2">
                  {slides.map((slide, idx) => {
                    const isCurrent = idx === activeIndex;
                    const fillWidth = isCurrent ? `${progress}%` : idx < activeIndex ? "100%" : "0%";
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => selectSlide(idx)}
                        aria-label={`Jump to chapter ${slide.num}: ${slide.title}`}
                        className="lg-tap text-left py-1.5 px-1 cursor-pointer group"
                      >
                        <div className="h-1.5 w-full rounded-full bg-[#0d1220]/10 overflow-hidden mb-1.5">
                          <div
                            className="h-full rounded-full transition-[width] duration-150"
                            style={{
                              width: fillWidth,
                              backgroundColor: slide.accent,
                            }}
                          />
                        </div>
                        <span
                          className={`block text-[0.72rem] font-bold truncate ${
                            isCurrent ? "text-[#0d1220]" : "text-[#606d85] group-hover:text-[#0d1220]"
                          }`}
                        >
                          {slide.num} &bull; {slide.id === "web-studio" ? "Web" : slide.id === "ecosystem-cloud" ? "AI & Cloud" : "Apps"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </ParallaxLayer>

              {/* Right Opaque Narrative & Controls Capsule */}
              <div className="glass-card-opaque p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div key={current.id} className="lg-panel-in space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.72rem] font-extrabold uppercase tracking-[0.05em]"
                      style={{
                        backgroundColor: `${current.accent}1a`,
                        color: current.accent,
                      }}
                    >
                      {current.icon}
                      <span>Practice {current.num}</span>
                    </span>
                    <span className="text-[0.74rem] font-bold text-[#606d85] tabular-nums">
                      0{activeIndex + 1} / 0{slides.length}
                    </span>
                  </div>

                  <h3 className="text-[1.45rem] sm:text-[1.7rem] font-extrabold text-[#0d1220] tracking-[-0.036em] leading-[1.1]">
                    {current.title}
                  </h3>

                  <p className="prose-justify text-[0.9rem] text-[#374157] leading-[1.62]">
                    {current.subtitle}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="glass-well p-2.5 grid grid-cols-3 gap-1.5">
                    {slides.map((slide, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => selectSlide(idx)}
                          className={`lg-tap px-2.5 min-h-[40px] rounded-[14px] text-[0.75rem] font-bold cursor-pointer truncate ${
                            active
                              ? "glass-pill-dark text-white rounded-[14px]"
                              : "bg-white/75 text-[#374157] hover:bg-white"
                          }`}
                        >
                          {slide.num} {slide.id === "web-studio" ? "Web" : slide.id === "ecosystem-cloud" ? "Cloud/AI" : "Mobile"}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href={current.href}
                      className="lg-tap group inline-flex items-center justify-center gap-1.5 px-5 min-h-[44px] rounded-full glass-pill-accent text-white text-[0.84rem] font-semibold"
                    >
                      <span>{current.cta}</span>
                      <ArrowRight className="w-4 h-4 lg-arrow" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/services"
                      className="lg-tap inline-flex items-center justify-center px-5 min-h-[44px] rounded-full glass-pill-white text-[#0d1220] text-[0.84rem] font-semibold"
                    >
                      All 7 Practices
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
