"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Check, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";

interface StoryChapter {
  id: string;
  tabLabel: string;
  period: string;
  eyebrow: string;
  title: string;
  summary: string;
  metricValue: number;
  metricSuffix: string;
  metricLabel: string;
  color: string;
  points: string[];
  ctaLabel: string;
  ctaHref: string;
}

const chapters: StoryChapter[] = [
  {
    id: "foundation",
    tabLabel: "2022 · Roots",
    period: "Chapter 01",
    eyebrow: "Engineering Foundation",
    title: "Built to replace slow, bloated agency templates.",
    summary:
      "ForbTech started with a simple observation: local clinics, gyms, and retail brands were paying high retainers for sluggish sites that failed to convert 4G mobile visitors.",
    metricValue: 2,
    metricSuffix: "s",
    metricLabel: "Target 4G Load Ceiling",
    color: "#0071e3",
    points: [
      "Zero WordPress plugin bloat — clean hand-authored React & Next.js code",
      "Mobile-first layouts engineered specifically for 360px–430px screens",
      "Transparent fixed-scope quotes instead of unpredictable hourly billing",
    ],
    ctaLabel: "Read Our Story",
    ctaHref: "/about",
  },
  {
    id: "local-seo",
    tabLabel: "2023 · Maps",
    period: "Chapter 02",
    eyebrow: "Local Search Dominance",
    title: "Turning Google Maps into a 24/7 inbound engine.",
    summary:
      "Beyond building fast websites, we engineered structured LocalBusiness schema, verified Google Business Profiles, and 1-tap review QR funnels across Gujarat cities.",
    metricValue: 3,
    metricSuffix: "-Pack",
    metricLabel: "Top Maps Placement",
    color: "#5e5ce6",
    points: [
      "City-specific SEO architecture for Ahmedabad, Surat, Vadodara & Rajkot",
      "Geotagged storefront photography & verified category authority",
      "Direct WhatsApp inquiry buttons replacing 10-field contact forms",
    ],
    ctaLabel: "Explore Maps SEO",
    ctaHref: "/services/google-business-profile",
  },
  {
    id: "commerce",
    tabLabel: "2024 · Apps",
    period: "Chapter 03",
    eyebrow: "Zero-Commission Commerce & Apps",
    title: "Helping businesses keep 100% of every order margin.",
    summary:
      "We launched direct WhatsApp ordering menus, custom e-commerce storefronts, and cross-platform booking portals so owners bypass 30% aggregator commissions.",
    metricValue: 0,
    metricSuffix: "%",
    metricLabel: "Aggregator Commission",
    color: "#0fa37c",
    points: [
      "Itemized WhatsApp cart checkout + direct UPI / payment gateway flows",
      "Custom admin dashboards and OTP-authenticated client portals",
      "6+ verified live production deployments running on global edge CDNs",
    ],
    ctaLabel: "Inspect Live Work",
    ctaHref: "/work",
  },
  {
    id: "now",
    tabLabel: "Now · Scale",
    period: "Chapter 04",
    eyebrow: "ForbTech Solutions Today",
    title: "Full-spectrum IT, AI automation & cloud engineering.",
    summary:
      "Today ForbTech operates as an agile software and IT partner — combining enterprise engineering rigor, AI workflow bots, cloud infrastructure, and 100% client IP ownership.",
    metricValue: 100,
    metricSuffix: "%",
    metricLabel: "Code & IP Ownership",
    color: "#d97706",
    points: [
      "AI WhatsApp assistants & automated CRM lead routing pipelines",
      "Managed cloud hosting, DNS hardening, and Google Workspace suites",
      "Direct founder-architect accountability from blueprint to launch",
    ],
    ctaLabel: "Start a Project",
    ctaHref: "/contact",
  },
];

export function CompanyStoryChapters() {
  const [activeId, setActiveId] = useState(chapters[0].id);
  const currentIdx = chapters.findIndex((c) => c.id === activeId);
  const current = chapters[currentIdx] || chapters[0];

  const goPrev = () => {
    const prevIdx = (currentIdx - 1 + chapters.length) % chapters.length;
    setActiveId(chapters[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (currentIdx + 1) % chapters.length;
    setActiveId(chapters[nextIdx].id);
  };

  return (
    <section id="story" className="py-10 sm:py-14">
      <div className="lg-container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Story & Evolution"
            accentColor="#5e5ce6"
            title="Four chapters of engineering clarity."
            subhead="Step through how ForbTech Solutions evolved from fast local websites into a full-stack software, AI, and cloud partner."
            rightSlot={
              <SegmentedControl
                ariaLabel="Select company story chapter"
                options={chapters.map((c) => ({ id: c.id, label: c.tabLabel }))}
                value={activeId}
                onChange={setActiveId}
              />
            }
          />
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="glass-tray">
            <div
              key={current.id}
              className="lg-panel-in glass-card-strong p-6 sm:p-8"
            >
              <div className="bento-grid-main items-stretch">
                {/* Left Narrative */}
                <div className="flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span
                        className="px-3 py-1 rounded-full text-[0.7rem] font-extrabold uppercase tracking-[0.05em]"
                        style={{
                          backgroundColor: `${current.color}1a`,
                          color: current.color,
                        }}
                      >
                        {current.period}
                      </span>
                      <span className="text-[0.76rem] font-bold text-[#606d85]">
                        {current.eyebrow}
                      </span>
                    </div>

                    <h3 className="text-[1.45rem] sm:text-[1.8rem] font-extrabold text-[#0d1220] tracking-[-0.036em] leading-[1.1] mb-3">
                      {current.title}
                    </h3>

                    <p className="prose-justify text-[0.92rem] text-[#374157] leading-[1.62] mb-5">
                      {current.summary}
                    </p>

                    <div className="glass-well p-4 space-y-2.5">
                      {current.points.map((pt) => (
                        <div
                          key={pt}
                          className="flex items-start gap-2.5 text-[0.84rem] font-semibold text-[#0d1220]"
                        >
                          <Check
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: current.color }}
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Prev / Next + CTA */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous chapter"
                        className="lg-tap w-10 h-10 rounded-full glass-pill-white inline-flex items-center justify-center text-[#0d1220] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-[0.76rem] font-bold text-[#606d85] tabular-nums px-1">
                        0{currentIdx + 1} / 0{chapters.length}
                      </span>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next chapter"
                        className="lg-tap w-10 h-10 rounded-full glass-pill-white inline-flex items-center justify-center text-[#0d1220] cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <Link
                      href={current.ctaHref}
                      className="lg-tap group inline-flex items-center gap-1.5 px-5 min-h-[42px] rounded-full glass-pill-dark text-white text-[0.82rem] font-semibold"
                    >
                      <span>{current.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Right Oversized Metric Podium Capsule */}
                <div className="glass-card-opaque p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="lg-kicker" style={{ color: current.color }}>
                      Key Benchmark
                    </span>
                    <span className="text-[0.72rem] font-bold text-[#606d85]">
                      Verified SLA
                    </span>
                  </div>

                  <div className="my-auto py-4">
                    <div
                      className="text-[clamp(3.2rem,6vw,4.75rem)] font-extrabold tracking-[-0.05em] leading-none tabular-nums"
                      style={{ color: current.color }}
                    >
                      <AnimatedNumber
                        value={current.metricValue}
                        suffix={current.metricSuffix}
                      />
                    </div>
                    <p className="text-[0.96rem] font-bold text-[#0d1220] mt-3">
                      {current.metricLabel}
                    </p>
                  </div>

                  <div className="glass-well px-4 py-3 text-[0.76rem] font-semibold text-[#374157]">
                    Engineered in Gujarat &bull; Deployed globally on Edge CDN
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
