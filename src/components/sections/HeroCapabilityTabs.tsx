"use client";

import React, { useState } from "react";
import { SegmentedControl } from "@/components/ui/SegmentedControl";

interface CapabilityTab {
  id: string;
  label: string;
  summary: string;
  tags: string[];
  color: string;
}

const tabs: CapabilityTab[] = [
  {
    id: "websites",
    label: "Websites",
    summary:
      "Fast Next.js business websites engineered for sub-2s Indian 4G loads, crisp typography, and full source-code ownership.",
    tags: ["Next.js 16", "Sub-2s 4G", "Mobile-First", "100% Owned"],
    color: "#0071e3",
  },
  {
    id: "seo",
    label: "Maps SEO",
    summary:
      "Google Business Profile verification, local schema markup, and city-keyword pages built to rank in the top 3-pack without ad spend.",
    tags: ["Top 3-Pack", "Local Schema", "Ahmedabad", "Zero Ad Spend"],
    color: "#5e5ce6",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    summary:
      "Direct 1-tap WhatsApp menus, appointment bookings, and itemized inquiry funnels so buyers reach your phone without 30% fees.",
    tags: ["0% Commission", "1-Tap Booking", "Catalogs", "Instant Lead"],
    color: "#0fa37c",
  },
];

export function HeroCapabilityTabs() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === activeId) || tabs[0];

  return (
    <div className="space-y-2.5">
      <SegmentedControl
        ariaLabel="Explore core capabilities"
        options={tabs.map((t) => ({ id: t.id, label: t.label }))}
        value={activeId}
        onChange={setActiveId}
      />

      <div key={current.id} className="lg-panel-in glass-well p-4">
        <p className="prose-justify text-[0.84rem] text-[#374157] leading-[1.56] mb-3">
          {current.summary}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {current.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full bg-white/85 border border-white text-[0.7rem] font-bold"
              style={{ color: current.color }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
