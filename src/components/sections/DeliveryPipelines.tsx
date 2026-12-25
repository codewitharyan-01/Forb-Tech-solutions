"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Globe, MapPin, MessageSquare, ShieldCheck } from "lucide-react";

interface PipelineNode {
  num: string;
  label: string;
  detail: string;
}

interface PipelineSystem {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  soft: string;
  icon: React.ReactNode;
  nodes: PipelineNode[];
}

const systems: PipelineSystem[] = [
  {
    id: "speed-pipeline",
    title: "Speed-First Build Pipeline",
    subtitle: "From blank repo to sub-2s 4G production launch",
    accent: "#0071e3",
    soft: "rgba(0, 113, 227, 0.11)",
    icon: <Globe className="w-4 h-4" aria-hidden="true" />,
    nodes: [
      { num: "01", label: "Scope", detail: "15-minute WhatsApp brief locks exact pages, copy needs, and fixed price upfront." },
      { num: "02", label: "Design", detail: "Clean mobile-first glass layout prototyped for thumb reach on 360px–430px phones." },
      { num: "03", label: "Build", detail: "Handcrafted Next.js 16 + static generation tuned for zero layout shift and fast LCP." },
      { num: "04", label: "Launch", detail: "Live preview verified on real 4G devices, connected to your domain, and handed over." },
    ],
  },
  {
    id: "maps-pipeline",
    title: "Google Maps & Local SEO Ops",
    subtitle: "Turn nearby searches into daily phone calls",
    accent: "#5e5ce6",
    soft: "rgba(94, 92, 230, 0.11)",
    icon: <MapPin className="w-4 h-4" aria-hidden="true" />,
    nodes: [
      { num: "01", label: "Audit", detail: "Review existing Maps pin, duplicate listings, and competitor categories in your city." },
      { num: "02", label: "Schema", detail: "Embed LocalBusiness JSON-LD with phone, hours, area served, and verified services." },
      { num: "03", label: "Pages", detail: "Build dedicated service and Gujarat city landing pages targeting high-intent queries." },
      { num: "04", label: "Rank", detail: "Submit sitemap, verify Google Search Console indexing, and track map impressions." },
    ],
  },
  {
    id: "whatsapp-pipeline",
    title: "Zero-Commission Order Flow",
    subtitle: "Direct WhatsApp leads without aggregator cuts",
    accent: "#0fa37c",
    soft: "rgba(15, 163, 124, 0.11)",
    icon: <MessageSquare className="w-4 h-4" aria-hidden="true" />,
    nodes: [
      { num: "01", label: "Browse", detail: "Customers open your menu, treatment guide, or catalog immediately on mobile." },
      { num: "02", label: "Select", detail: "Clear pricing and service details eliminate back-and-forth calls during busy hours." },
      { num: "03", label: "Tap", detail: "1-tap CTA opens WhatsApp with a structured, pre-filled inquiry or order summary." },
      { num: "04", label: "Close", detail: "Confirm directly with the buyer and keep 100% of every order margin." },
    ],
  },
  {
    id: "handover-pipeline",
    title: "Full Ownership Handover",
    subtitle: "Zero agency lock-in or surprise monthly fees",
    accent: "#d97706",
    soft: "rgba(217, 119, 6, 0.12)",
    icon: <ShieldCheck className="w-4 h-4" aria-hidden="true" />,
    nodes: [
      { num: "01", label: "Repo", detail: "All source code is pushed cleanly to a GitHub repository owned by your account." },
      { num: "02", label: "Domain", detail: "DNS records and domain renewal remain registered strictly under your own name." },
      { num: "03", label: "Cloud", detail: "Production hosting and SSL certificates run on your own Vercel or cloud dashboard." },
      { num: "04", label: "Support", detail: "Simple optional updates on demand — never mandatory retainers holding files hostage." },
    ],
  },
];

export function DeliveryPipelines() {
  const [activeNodes, setActiveNodes] = useState<Record<string, number>>({
    "speed-pipeline": 0,
    "maps-pipeline": 0,
    "whatsapp-pipeline": 0,
    "handover-pipeline": 0,
  });

  return (
    <section className="py-10 sm:py-14">
      <div className="lg-container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="04 · Systems & Delivery"
            accentColor="#5e5ce6"
            title="Interactive delivery architecture."
            subhead="Click any step inside a pipeline to inspect how we engineer speed, rankings, WhatsApp conversions, and clean ownership."
          />
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="glass-tray">
            <div className="bento-grid-2">
              {systems.map((sys) => {
                const selectedIdx = activeNodes[sys.id] ?? 0;
                const activeNode = sys.nodes[selectedIdx];

                return (
                  <div
                    key={sys.id}
                    className="glass-card-strong p-5 sm:p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-[1.15rem] sm:text-[1.24rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-1">
                          {sys.title}
                        </h3>
                        <p className="text-[0.8rem] text-[#606d85] leading-[1.45]">
                          {sys.subtitle}
                        </p>
                      </div>
                      <div
                        className="w-10 h-10 rounded-[14px] flex items-center justify-center shrink-0 border border-white/85"
                        style={{ backgroundColor: sys.soft, color: sys.accent }}
                      >
                        {sys.icon}
                      </div>
                    </div>

                    {/* 4-Step Interactive Node Pipeline */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {sys.nodes.map((node, idx) => {
                        const isSelected = idx === selectedIdx;
                        return (
                          <button
                            key={node.num}
                            type="button"
                            onClick={() =>
                              setActiveNodes((prev) => ({ ...prev, [sys.id]: idx }))
                            }
                            aria-pressed={isSelected}
                            className={`lg-tap px-2.5 py-2.5 min-h-[44px] rounded-[16px] text-left cursor-pointer border transition-colors ${
                              isSelected
                                ? "glass-pill-dark text-white border-transparent rounded-[16px]"
                                : "bg-white/65 border-white/90 text-[#374157] hover:bg-white/90"
                            }`}
                          >
                            <span
                              className="block text-[0.65rem] font-extrabold tabular-nums leading-none mb-1"
                              style={{ color: isSelected ? "#ffffff" : sys.accent }}
                            >
                              {node.num}
                            </span>
                            <span className="block text-[0.78rem] font-bold leading-none truncate">
                              {node.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Live Detail Caption */}
                    <div
                      key={`${sys.id}-${activeNode.num}`}
                      className="lg-panel-in glass-well p-4 text-[0.82rem] leading-[1.56] text-[#0d1220]"
                    >
                      <span
                        className="text-[0.7rem] font-extrabold uppercase tracking-[0.06em] block mb-1 tabular-nums"
                        style={{ color: sys.accent }}
                      >
                        Step {activeNode.num} &bull; {activeNode.label}
                      </span>
                      <p className="text-[#374157] font-medium">{activeNode.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
