"use client";

import React, { useState } from "react";
import Link from "next/link";
import { projectsData } from "@/content/projects";
import { ArrowUpRight, Zap, ChevronDown, ArrowRight, X, Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { TiltGlass } from "@/components/ui/TiltGlass";

const categories = [
  { id: "all", label: "All" },
  { id: "clinics", label: "Clinics" },
  { id: "gyms", label: "Gyms" },
  { id: "restaurants", label: "Food" },
  { id: "ecommerce", label: "Retail" },
];

const accentByIndustry: Record<string, { fg: string; soft: string }> = {
  clinics: { fg: "#0071e3", soft: "rgba(0, 113, 227, 0.11)" },
  gyms: { fg: "#0fa37c", soft: "rgba(15, 163, 124, 0.11)" },
  restaurants: { fg: "#d97706", soft: "rgba(217, 119, 6, 0.12)" },
  ecommerce: { fg: "#5e5ce6", soft: "rgba(94, 92, 230, 0.11)" },
  manufacturing: { fg: "#e11d48", soft: "rgba(225, 29, 72, 0.11)" },
};

export function AppleWorkShowcase() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>(projectsData[0]?.id ?? null);

  const filteredProjects =
    selectedCategory === "all"
      ? projectsData
      : projectsData.filter((p) => p.industry === selectedCategory);

  const handleCategoryChange = (id: string) => {
    setSelectedCategory(id);
    const nextList =
      id === "all" ? projectsData : projectsData.filter((p) => p.industry === id);
    setExpandedId(nextList[0]?.id ?? null);
  };

  return (
    <section className="py-5 sm:py-6">
      <div className="lg-container">
        <SectionHeader
          eyebrow="04 · Verified Production Work"
          title="Live client websites. Tap any tile to inspect."
          subhead="Every project below is a real business in Gujarat. Select a tile to expand its full case preview, measurable result, and live link."
          rightSlot={
            <SegmentedControl
              ariaLabel="Filter client work by industry"
              options={categories}
              value={selectedCategory}
              onChange={handleCategoryChange}
            />
          }
        />

        {/* Expandable Tile Pattern inside Recessed Tray */}
        <div className="glass-tray">
          <div className="bento-grid-3">
            {filteredProjects.map((project) => {
              const isExpanded = expandedId === project.id;
              const palette = accentByIndustry[project.industry] || {
                fg: "#0071e3",
                soft: "rgba(0, 113, 227, 0.11)",
              };

              return (
                <React.Fragment key={project.id}>
                  <TiltGlass maxTilt={3.5} className="h-full">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : project.id)}
                      aria-expanded={isExpanded}
                      className={`lg-tap w-full h-full text-left p-5 rounded-[24px] flex flex-col justify-between gap-4 cursor-pointer min-w-0 border transition-colors ${isExpanded
                        ? "glass-card-opaque border-[#0071e3]/45"
                        : "glass-card hover:bg-white/80"
                        }`}
                    >
                    <div className="w-full min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <span
                          className="text-[0.68rem] font-bold px-2.5 py-1 rounded-full truncate"
                          style={{ backgroundColor: palette.soft, color: palette.fg }}
                        >
                          {project.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[0.68rem] font-bold text-[#0b7a5d] bg-[#0fa37c]/11 px-2 py-0.5 rounded-full shrink-0 tabular-nums">
                          <Zap className="w-3 h-3" aria-hidden="true" />
                          <span>4G</span>
                        </span>
                      </div>

                      <h3 className="text-[1.15rem] font-extrabold text-[#0d1220] tracking-[-0.03em] leading-[1.15] mb-1.5">
                        {project.title}
                      </h3>
                      <p className="text-[0.8rem] text-[#374157] leading-[1.5] line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="w-full pt-3 border-t border-[#0d1220]/8 flex items-center justify-between gap-2 text-[0.74rem] font-bold">
                      <span style={{ color: palette.fg }}>
                        {isExpanded ? "Hide details" : "Expand preview"}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""
                          }`}
                        style={{ color: palette.fg }}
                        aria-hidden="true"
                      />
                    </div>
                    </button>
                  </TiltGlass>

                  {/* Full-width expanded glass detail capsule (grid-column: 1 / -1) */}
                  {isExpanded && (
                    <div
                      className="lg-expand-in glass-card-opaque p-5 sm:p-7"
                      style={{ gridColumn: "1 / -1" }}
                    >
                      <div className="bento-grid-main items-stretch">
                        {/* Preview Frame */}
                        <div className="glass-well p-4 sm:p-5 flex flex-col justify-between gap-4">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5" aria-hidden="true">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#e11d48]/70" />
                              <span className="w-2.5 h-2.5 rounded-full bg-[#d97706]/70" />
                              <span className="w-2.5 h-2.5 rounded-full bg-[#0fa37c]/70" />
                            </div>
                            <span className="text-[0.72rem] font-bold text-[#606d85] truncate">
                              {project.client}
                            </span>
                          </div>

                          <div className="py-2">
                            <span
                              className="lg-kicker mb-2"
                              style={{ color: palette.fg }}
                            >
                              {project.category}
                            </span>
                            <h4 className="text-[1.4rem] sm:text-[1.65rem] font-extrabold text-[#0d1220] tracking-[-0.036em] leading-[1.1] mb-2">
                              {project.title}
                            </h4>
                            <p className="prose-justify text-[0.85rem] text-[#374157] leading-[1.58]">
                              {project.solution}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {project.techUsed.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-full bg-white border border-[#0d1220]/8 text-[0.7rem] font-bold text-[#374157]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Summary, Deliverables & Actions */}
                        <div className="flex flex-col justify-between gap-5 p-1">
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-3">
                              <span className="lg-kicker" style={{ color: "#0fa37c" }}>
                                Verified Outcome
                              </span>
                              <button
                                type="button"
                                onClick={() => setExpandedId(null)}
                                aria-label="Collapse project details"
                                className="lg-tap w-8 h-8 rounded-full glass-pill-white inline-flex items-center justify-center text-[#374157] cursor-pointer shrink-0"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <p className="prose-justify text-[0.9rem] font-semibold text-[#0d1220] leading-[1.55] mb-4">
                              {project.measurableResult}
                            </p>

                            <ul className="space-y-1.5 text-[0.8rem] text-[#374157]">
                              {project.deliverables.slice(0, 4).map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <Check className="w-3.5 h-3.5 text-[#0fa37c] shrink-0 mt-0.5" aria-hidden="true" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[#0d1220]/8">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="lg-tap inline-flex items-center justify-center gap-1.5 px-5 min-h-[42px] rounded-full glass-pill-accent text-white text-[0.82rem] font-semibold"
                            >
                              <span>Open Live Site</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                            <Link
                              href={`/work/${project.slug}`}
                              className="lg-tap group inline-flex items-center justify-center gap-1.5 px-5 min-h-[42px] rounded-full glass-pill-white text-[#0d1220] text-[0.82rem] font-semibold"
                            >
                              <span>Full Case Study</span>
                              <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Bottom Inline Action Rail */}
          <div className="mt-3.5 glass-well px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[0.82rem] font-semibold text-[#374157] text-center sm:text-left">
              Want a live demo walkthrough tailored to your exact industry?
            </p>
            <Link
              href="/work"
              className="lg-tap group shrink-0 inline-flex items-center gap-1.5 glass-pill-dark px-5 min-h-[40px] text-[0.8rem] font-semibold text-white"
            >
              <span>Explore All 6 Projects</span>
              <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
