"use client";

import React, { useState } from "react";
import Link from "next/link";
import { projectsData } from "@/content/projects";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { TiltGlass } from "@/components/ui/TiltGlass";
import { TextReveal } from "@/components/ui/TextReveal";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ArrowRight, ArrowUpRight, ShieldCheck, Check, Zap, Layers } from "lucide-react";

const filters = [
  { id: "all", label: "All (6)" },
  { id: "clinics", label: "Clinics" },
  { id: "gyms", label: "Gyms" },
  { id: "restaurants", label: "Food" },
  { id: "ecommerce", label: "Retail" },
];

const paletteByIndustry: Record<string, { fg: string; soft: string }> = {
  clinics: { fg: "#0071e3", soft: "rgba(0,113,227,0.11)" },
  gyms: { fg: "#0fa37c", soft: "rgba(15,163,124,0.11)" },
  restaurants: { fg: "#d97706", soft: "rgba(217,119,6,0.12)" },
  ecommerce: { fg: "#5e5ce6", soft: "rgba(94,92,230,0.11)" },
  manufacturing: { fg: "#e11d48", soft: "rgba(225,29,72,0.11)" },
};

export function LiveClientWorkSection() {
  const [category, setCategory] = useState("all");
  const [spotlightId, setSpotlightId] = useState(projectsData[0].id);

  const visible =
    category === "all"
      ? projectsData
      : projectsData.filter((p) => p.industry === category);

  const spotlight =
    visible.find((p) => p.id === spotlightId) || visible[0] || projectsData[0];
  const spotPalette = paletteByIndustry[spotlight.industry] || paletteByIndustry.clinics;

  const handleFilter = (nextCat: string) => {
    setCategory(nextCat);
    const list =
      nextCat === "all"
        ? projectsData
        : projectsData.filter((p) => p.industry === nextCat);
    if (list.length > 0) setSpotlightId(list[0].id);
  };

  return (
    <section id="work-showcase" className="py-5 sm:py-7">
      <div className="lg-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4">
          <div>
            <span className="lg-kicker mb-1" style={{ color: "#5e5ce6" }}>
              Live Client Work
            </span>
            <TextReveal
              text="Real businesses. Verified in production."
              as="h2"
              className="lg-section-title"
            />
          </div>
          <SegmentedControl
            ariaLabel="Filter live client work by industry"
            options={filters}
            value={category}
            onChange={handleFilter}
          />
        </div>

        <div className="glass-tray space-y-2.5">
          {/* Featured Interactive Spotlight Div */}
          <div
            key={spotlight.id}
            className="lg-panel-in glass-card-opaque p-5 sm:p-7"
          >
            <div className="bento-grid-main items-stretch gap-4">
              {/* Left Simulated Browser Preview Frame */}
              <div className="glass-well p-4 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0d1220]/8">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#e11d48]/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d97706]/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0fa37c]/75" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#0d1220]/8 text-[0.7rem] font-bold text-[#0d1220] truncate max-w-[230px]">
                    <ShieldCheck className="w-3 h-3 text-[#0fa37c] shrink-0" aria-hidden="true" />
                    <span className="truncate">{spotlight.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[0.68rem] font-bold text-[#0b7a5d] shrink-0">
                    <span className="lg-live-dot" aria-hidden="true" />
                    <span className="hidden sm:inline">Live</span>
                  </span>
                </div>

                <div className="space-y-2.5">
                  <span
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[0.68rem] font-extrabold uppercase tracking-[0.05em]"
                    style={{ backgroundColor: spotPalette.soft, color: spotPalette.fg }}
                  >
                    {spotlight.category}
                  </span>
                  <h3 className="text-[1.45rem] sm:text-[1.8rem] font-extrabold text-[#0d1220] tracking-[-0.036em] leading-[1.08]">
                    {spotlight.title}
                  </h3>
                  <p className="prose-justify text-[0.86rem] text-[#374157] leading-[1.56]">
                    {spotlight.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {spotlight.techUsed.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-white border border-[#0d1220]/8 text-[0.7rem] font-bold text-[#374157]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Challenge -> Solution -> Outcome Cards */}
              <div className="flex flex-col justify-between gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="glass-well p-3.5">
                    <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.06em] text-[#606d85] block mb-1">
                      Challenge
                    </span>
                    <p className="text-[0.78rem] text-[#374157] leading-[1.48] line-clamp-4">
                      {spotlight.problem}
                    </p>
                  </div>
                  <div className="glass-well p-3.5">
                    <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.06em] text-[#0071e3] block mb-1">
                      Solution
                    </span>
                    <p className="text-[0.78rem] text-[#374157] leading-[1.48] line-clamp-4">
                      {spotlight.solution}
                    </p>
                  </div>
                </div>

                <div className="rounded-[18px] p-3.5 bg-[#0fa37c]/10 border border-[#0fa37c]/20">
                  <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.06em] text-[#0b7a5d] block mb-1">
                    Verified Outcome
                  </span>
                  <p className="text-[0.82rem] font-bold text-[#0d1220] leading-[1.45]">
                    {spotlight.measurableResult}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[0.76rem] font-semibold text-[#0d1220]">
                  {spotlight.deliverables.slice(0, 4).map((d) => (
                    <div key={d} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#0fa37c] shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="truncate">{d}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={spotlight.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lg-tap inline-flex items-center justify-center gap-1.5 px-5 min-h-[42px] rounded-full glass-pill-accent text-white text-[0.8rem] font-bold"
                  >
                    <span>Open Live Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <Link
                    href={`/work/${spotlight.slug}`}
                    className="lg-tap group inline-flex items-center justify-center gap-1.5 px-5 min-h-[42px] rounded-full glass-pill-white text-[#0d1220] text-[0.8rem] font-bold"
                  >
                    <span>Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Interactive Selector Grid (clicks switch Spotlight) */}
          <div className="bento-grid-3">
            {visible.map((project) => {
              const isSelected = project.id === spotlight.id;
              const pal = paletteByIndustry[project.industry] || paletteByIndustry.clinics;
              return (
                <TiltGlass key={project.id} maxTilt={4} className="h-full">
                  <button
                    type="button"
                    onClick={() => setSpotlightId(project.id)}
                    aria-pressed={isSelected}
                    className={`lg-tap w-full h-full text-left p-4 sm:p-5 rounded-[22px] flex flex-col justify-between gap-3 cursor-pointer border transition-colors ${
                      isSelected
                        ? "glass-card-opaque border-[#0071e3]/50"
                        : "glass-card-strong hover:bg-white/85"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[0.66rem] font-bold truncate"
                          style={{ backgroundColor: pal.soft, color: pal.fg }}
                        >
                          {project.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[0.68rem] font-bold text-[#0b7a5d] shrink-0">
                          <Zap className="w-3 h-3" aria-hidden="true" />
                          <span>4G</span>
                        </span>
                      </div>

                      <h3 className="text-[1.06rem] font-extrabold text-[#0d1220] tracking-[-0.025em] mb-1">
                        {project.title}
                      </h3>
                      <p className="text-[0.76rem] text-[#374157] leading-[1.48] line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-[#0d1220]/8 flex items-center justify-between text-[0.72rem] font-bold">
                      <span style={{ color: pal.fg }}>
                        {isSelected ? "Viewing Spotlight" : "Inspect Project"}
                      </span>
                      <Layers className="w-3.5 h-3.5" style={{ color: pal.fg }} aria-hidden="true" />
                    </div>
                  </button>
                </TiltGlass>
              );
            })}
          </div>

          {/* Bottom Proof Stats + Action Strip */}
          <div className="glass-well p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[0.78rem] font-bold text-[#0d1220] tabular-nums">
              <span><AnimatedNumber value={6} suffix="+" /> Live Sites</span>
              <span className="text-[#0fa37c]"><AnimatedNumber value={0} suffix="%" /> Aggregator Fees</span>
              <span className="text-[#0071e3]"><AnimatedNumber value={2.0} decimals={1} prefix="< " suffix="s" /> 4G Load</span>
            </div>

            <Link
              href="/work"
              className="lg-tap group inline-flex items-center justify-center gap-1.5 px-5 min-h-[40px] rounded-full glass-pill-dark text-white text-[0.78rem] font-bold shrink-0"
            >
              <span>Browse All 6 Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
