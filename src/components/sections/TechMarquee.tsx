"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const lineOne = [
  { num: "01", label: "Next.js 16" },
  { num: "02", label: "React 19" },
  { num: "03", label: "TypeScript" },
  { num: "04", label: "Tailwind v4" },
  { num: "05", label: "App Router" },
  { num: "06", label: "Static Gen" },
  { num: "07", label: "Edge CDN" },
  { num: "08", label: "Core Web Vitals" },
];

const lineTwo = [
  { num: "01", label: "Google Maps SEO" },
  { num: "02", label: "JSON-LD Schema" },
  { num: "03", label: "WhatsApp API" },
  { num: "04", label: "Local Keywords" },
  { num: "05", label: "GitHub Handover" },
  { num: "06", label: "SSL & DNS" },
  { num: "07", label: "Mobile-First UI" },
  { num: "08", label: "Lighthouse 99" },
];

const speedOptions = [
  { id: "cruise", label: "Cruise" },
  { id: "express", label: "Express" },
  { id: "pause", label: "Pause" },
];

export function TechMarquee() {
  const [speed, setSpeed] = useState("cruise");

  const duration = speed === "express" ? "16s" : "34s";
  const isPaused = speed === "pause";

  return (
    <section className="py-10 sm:py-14">
      <div className="lg-container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="06 · Capabilities & Stack"
            accentColor="#0fa37c"
            title="Modern stack. Tuned for speed."
            subhead="Dual-line transit marquee of every technology and SEO layer we ship in production. Hover any track or adjust pace below."
            rightSlot={
              <SegmentedControl
                ariaLabel="Marquee speed control"
                options={speedOptions}
                value={speed}
                onChange={setSpeed}
              />
            }
          />
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="glass-tray space-y-3">
            {/* Line 01 */}
            <div className="glass-card-strong p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="lg-kicker">Line 01 &bull; Frontend &amp; Edge Express</span>
                <span className="text-[0.7rem] font-bold text-[#606d85] tabular-nums">
                  {speed === "pause" ? "Paused" : speed === "express" ? "2× Speed" : "1× Speed"}
                </span>
              </div>

              <div className="lg-marquee-viewport">
                <div
                  className={`lg-marquee-track ${isPaused ? "is-paused" : ""}`}
                  style={{ ["--marquee-duration" as string]: duration }}
                >
                  {[...lineOne, ...lineOne].map((item, idx) => (
                    <div
                      key={`l1-${idx}`}
                      className="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/85 border border-white text-[0.78rem] font-bold text-[#0d1220] whitespace-nowrap"
                    >
                      <span className="text-[0.68rem] font-extrabold text-[#0071e3] tabular-nums">
                        {item.num}
                      </span>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Line 02 */}
            <div className="glass-card-strong p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="lg-kicker" style={{ color: "#5e5ce6" }}>
                  Line 02 &bull; SEO, WhatsApp &amp; Ownership Rapid
                </span>
                <span className="text-[0.7rem] font-bold text-[#606d85] tabular-nums">
                  8 Layers
                </span>
              </div>

              <div className="lg-marquee-viewport">
                <div
                  className={`lg-marquee-track is-reverse ${isPaused ? "is-paused" : ""}`}
                  style={{ ["--marquee-duration" as string]: duration }}
                >
                  {[...lineTwo, ...lineTwo].map((item, idx) => (
                    <div
                      key={`l2-${idx}`}
                      className="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/85 border border-white text-[0.78rem] font-bold text-[#0d1220] whitespace-nowrap"
                    >
                      <span className="text-[0.68rem] font-extrabold text-[#5e5ce6] tabular-nums">
                        {item.num}
                      </span>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
