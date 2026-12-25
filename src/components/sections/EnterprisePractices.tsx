"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesData } from "@/content/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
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
  { id: "all", label: "All Practices" },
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
    <section className="py-10 sm:py-14">
      <div className="lg-container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="03 · IT Service Practices"
            accentColor="#0071e3"
            title="Full-spectrum IT engineering, built for measurable ROI."
            subhead="From custom websites and Android/iOS portals to Google Business dominance, AI automation, and cloud IT infrastructure — delivered with enterprise precision."
            rightSlot={
              <SegmentedControl
                ariaLabel="Filter IT service practices"
                options={filterOptions}
                value={filter}
                onChange={setFilter}
              />
            }
          />
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="glass-tray">
            <div className="bento-grid-3">
              {visibleServices.map((service) => {
                const meta = iconMap[service.iconName] || iconMap.Globe;
                return (
                  <Link
                    key={service.id}
                    href={`/services/${service.slug}`}
                    className="lg-tap lg-hover-lift group glass-card-strong p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div
                          className="w-10 h-10 rounded-[14px] flex items-center justify-center shrink-0 border border-white/85"
                          style={{ backgroundColor: meta.soft, color: meta.color }}
                        >
                          {meta.icon}
                        </div>
                        <span className="text-[0.72rem] font-extrabold px-3 py-1 rounded-full bg-white/85 border border-white text-[#0d1220] tabular-nums whitespace-nowrap">
                          From {service.startingPrice}
                        </span>
                      </div>

                      <h3 className="text-[1.15rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-1.5 group-hover:text-[#0071e3] transition-colors">
                        {service.title}
                      </h3>
                      <p className="prose-justify text-[0.82rem] text-[#374157] leading-[1.56] mb-4">
                        {service.shortDescription}
                      </p>

                      <div className="glass-well p-3 space-y-1.5">
                        {service.deliverables.slice(0, 2).map((d, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 text-[0.75rem] font-semibold text-[#0d1220]"
                          >
                            <Check className="w-3.5 h-3.5 text-[#0fa37c] shrink-0 mt-0.5" aria-hidden="true" />
                            <span className="line-clamp-1">{d}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#0d1220]/8 flex items-center justify-between gap-2 text-[0.76rem] font-bold">
                      <span className="text-[#606d85] tabular-nums">{service.deliveryTime}</span>
                      <span className="inline-flex items-center gap-1" style={{ color: meta.color }}>
                        <span>Explore Scope</span>
                        <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
