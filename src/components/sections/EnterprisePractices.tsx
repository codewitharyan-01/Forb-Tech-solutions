"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesData } from "@/content/services";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { TiltGlass } from "@/components/ui/TiltGlass";
import {
  Globe,
  MapPin,
  Smartphone,
  ShieldCheck,
  Palette,
  ShoppingBag,
  Bot,
  ArrowRight,
  Check,
} from "lucide-react";

const iconMap: Record<string, { icon: React.ReactNode; color: string; soft: string; group: string }> = {
  Globe: {
    icon: <Globe className="w-4 h-4" aria-hidden="true" />,
    color: "#0071e3",
    soft: "rgba(0, 113, 227, 0.11)",
    group: "engineering",
  },
  Smartphone: {
    icon: <Smartphone className="w-4 h-4" aria-hidden="true" />,
    color: "#0fa37c",
    soft: "rgba(15, 163, 124, 0.11)",
    group: "engineering",
  },
  ShoppingBag: {
    icon: <ShoppingBag className="w-4 h-4" aria-hidden="true" />,
    color: "#e11d48",
    soft: "rgba(225, 29, 72, 0.11)",
    group: "engineering",
  },
  Palette: {
    icon: <Palette className="w-4 h-4" aria-hidden="true" />,
    color: "#d97706",
    soft: "rgba(217, 119, 6, 0.12)",
    group: "engineering",
  },
  MapPin: {
    icon: <MapPin className="w-4 h-4" aria-hidden="true" />,
    color: "#5e5ce6",
    soft: "rgba(94, 92, 230, 0.11)",
    group: "growth",
  },
  Bot: {
    icon: <Bot className="w-4 h-4" aria-hidden="true" />,
    color: "#5e5ce6",
    soft: "rgba(94, 92, 230, 0.11)",
    group: "growth",
  },
  ShieldCheck: {
    icon: <ShieldCheck className="w-4 h-4" aria-hidden="true" />,
    color: "#0071e3",
    soft: "rgba(0, 113, 227, 0.11)",
    group: "infra",
  },
};

const filterOptions = [
  { id: "all", label: "All" },
  { id: "engineering", label: "Web & Apps" },
  { id: "growth", label: "AI & Maps" },
  { id: "infra", label: "Cloud & IT" },
];

export function EnterprisePractices() {
  const [filter, setFilter] = useState("all");

  const visibleServices =
    filter === "all"
      ? servicesData
      : servicesData.filter((s) => (iconMap[s.iconName]?.group || "engineering") === filter);

  return (
    <section className="py-5 sm:py-6">
      <div className="lg-container">
        <div className="glass-tray">
          <div className="bento-grid-reverse items-start">
            {/* LEFT: Sticky Narrative Rail (stays pinned while right cards scroll) */}
            <div className="min-[1081px]:sticky min-[1081px]:top-[78px] glass-card-strong p-6 sm:p-7 space-y-5">
              <div>
                <span className="lg-kicker mb-2">03 · IT Service Practices</span>
                <TextReveal
                  text="Full-spectrum IT engineering, built for ROI."
                  as="h2"
                  className="text-[clamp(1.55rem,2.6vw,2.1rem)] font-extrabold text-[#0d1220] tracking-[-0.036em] leading-[1.08] mb-3"
                />
                <p className="prose-justify text-[0.88rem] text-[#374157] leading-[1.6]">
                  From custom websites and Android/iOS portals to Google Business dominance, AI automation, and cloud infrastructure — filter by practice below.
                </p>
              </div>

              <div>
                <SegmentedControl
                  ariaLabel="Filter IT service practices"
                  options={filterOptions}
                  value={filter}
                  onChange={setFilter}
                />
              </div>

              <div className="glass-well p-4 flex items-center justify-between gap-3 text-[0.8rem]">
                <span className="font-semibold text-[#606d85]">Active practices</span>
                <span className="font-extrabold text-[#0d1220] tabular-nums">
                  {visibleServices.length} of {servicesData.length}
                </span>
              </div>

              <Link
                href="/services"
                className="lg-tap group inline-flex items-center justify-center gap-1.5 w-full min-h-[44px] rounded-full glass-pill-dark text-white text-[0.82rem] font-semibold"
              >
                <span>Compare All Services</span>
                <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
              </Link>
            </div>

            {/* RIGHT: Cascading 3D-Tilt Practice Cards */}
            <div className="bento-grid-2">
              {visibleServices.map((service, idx) => {
                const meta = iconMap[service.iconName] || iconMap.Globe;
                return (
                  <ScrollReveal key={service.id} delay={idx * 45}>
                    <TiltGlass maxTilt={4} className="h-full">
                      <Link
                        href={`/services/${service.slug}`}
                        className="lg-tap group glass-card-strong p-5 sm:p-6 flex flex-col justify-between gap-4 h-full"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-3.5">
                            <div
                              className="w-10 h-10 rounded-[14px] flex items-center justify-center shrink-0 border border-white/85"
                              style={{ backgroundColor: meta.soft, color: meta.color }}
                            >
                              {meta.icon}
                            </div>
                            <span className="text-[0.7rem] font-extrabold px-2.5 py-1 rounded-full bg-white/85 border border-white text-[#0d1220] tabular-nums whitespace-nowrap">
                              From {service.startingPrice}
                            </span>
                          </div>

                          <h3 className="text-[1.1rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-1.5 group-hover:text-[#0071e3] transition-colors">
                            {service.title}
                          </h3>
                          <p className="prose-justify text-[0.8rem] text-[#374157] leading-[1.54] mb-3.5">
                            {service.shortDescription}
                          </p>

                          <div className="glass-well p-3 space-y-1.5">
                            {service.deliverables.slice(0, 2).map((d, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-2 text-[0.74rem] font-semibold text-[#0d1220]"
                              >
                                <Check className="w-3.5 h-3.5 text-[#0fa37c] shrink-0 mt-0.5" aria-hidden="true" />
                                <span className="line-clamp-1">{d}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-[#0d1220]/8 flex items-center justify-between gap-2 text-[0.74rem] font-bold">
                          <span className="text-[#606d85] tabular-nums">{service.deliveryTime}</span>
                          <span className="inline-flex items-center gap-1" style={{ color: meta.color }}>
                            <span>Explore</span>
                            <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    </TiltGlass>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
