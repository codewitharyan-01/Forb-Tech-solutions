"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, Pause, ShieldCheck, Clock, Zap, Sparkles } from "lucide-react";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { TextReveal } from "@/components/ui/TextReveal";

const stageHighlights = [
  { id: "web", label: "Web Platforms", stat: "99/100 Speed" },
  { id: "apps", label: "Apps & Portals", stat: "OTP + Cloud" },
  { id: "maps", label: "Google Maps SEO", stat: "Top 3-Pack" },
  { id: "ai", label: "AI Automation", stat: "24/7 WhatsApp" },
];

export function HeroCommandStage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [activeStage, setActiveStage] = useState(0);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section id="top" className="pt-3 sm:pt-4 pb-6">
      <div className="lg-container">
        {/* Centered Bold Hero Header */}
        <div className="text-center max-w-4xl mx-auto px-2 pt-3 sm:pt-6 pb-6 sm:pb-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill-white text-[0.72rem] font-extrabold text-[#0b7a5d] mb-4">
            <span className="lg-live-dot" aria-hidden="true" />
            <span>ForbTech Solutions &bull; Web, Apps, AI &amp; Local SEO</span>
          </div>

          <TextReveal
            text="Software built to win customers."
            as="h1"
            staggerMs={46}
            className="text-[clamp(2.35rem,6vw,4.5rem)] font-extrabold text-[#0d1220] tracking-[-0.048em] leading-[1.01]"
          />

          <p className="mt-4 text-[0.98rem] sm:text-[1.1rem] text-[#374157] leading-[1.55] max-w-2xl mx-auto">
            Fast Next.js websites, custom mobile apps, Google Maps #1 rankings, and WhatsApp AI workflows — delivered in days with 100% full code ownership.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <WhatsAppCTA
              size="lg"
              variant="accent"
              label="Start a Project"
              message="Hi Aryan, I'd like to discuss a website, app, or IT solution for my business."
            />
            <Link
              href="/work"
              className="lg-tap group inline-flex items-center justify-center gap-1.5 h-12 px-6 rounded-full glass-pill-white text-[0.9rem] font-bold text-[#0d1220]"
            >
              <span>View Case Studies</span>
              <ArrowRight className="w-4 h-4 lg-arrow" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.76rem] font-semibold text-[#606d85]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0071e3]" aria-hidden="true" />
              Fixed scope SLA
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#5e5ce6]" aria-hidden="true" />
              7-day avg launch
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#0fa37c]" aria-hidden="true" />
              100% IP ownership
            </span>
          </div>
        </div>

        {/* Full-Width Widescreen IT Video Stage */}
        <div className="glass-tray p-2.5 sm:p-3">
          <div className="relative rounded-[22px] overflow-hidden border border-white/90 bg-[#e8effa] aspect-[16/10] sm:aspect-[21/9] min-h-[260px]">
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              poster="/images/hero-studio-glass.jpg"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/videos/forbtech-services-bg.mp4" type="video/mp4" />
            </video>

            {/* Subtle gradient edge vignette for crisp overlay legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(238,243,251,0.18) 0%, rgba(13,18,32,0.06) 45%, rgba(13,18,32,0.62) 100%)",
              }}
            />

            {/* Top Row Floating Glass Badges */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-white text-[0.72rem] font-extrabold text-[#0d1220] shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#0071e3]" aria-hidden="true" />
                <span>ForbTech Engineering Studio</span>
              </span>

              <button
                type="button"
                onClick={toggleVideo}
                aria-label={playing ? "Pause background video" : "Play background video"}
                className="lg-tap inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0d1220]/82 text-white text-[0.72rem] font-bold cursor-pointer border border-white/15"
              >
                {playing ? (
                  <>
                    <Pause className="w-3 h-3" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>
            </div>

            {/* Bottom Interactive Capability Switcher Overlay */}
            <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
              <div className="flex flex-wrap gap-1.5">
                {stageHighlights.map((item, idx) => {
                  const isActive = idx === activeStage;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      className={`lg-tap px-3 py-1.5 rounded-full text-[0.73rem] font-bold cursor-pointer transition-colors ${
                        isActive
                          ? "bg-white text-[#0d1220] shadow-sm"
                          : "bg-[#0d1220]/58 text-white/92 border border-white/20 hover:bg-[#0d1220]/75"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/92 text-[#0d1220] text-[0.74rem] font-extrabold self-start sm:self-auto shadow-sm tabular-nums">
                <span className="text-[#0071e3]">{stageHighlights[activeStage].label}:</span>
                <span>{stageHighlights[activeStage].stat}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
