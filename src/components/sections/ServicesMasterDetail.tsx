"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesData } from "@/content/services";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { TiltGlass } from "@/components/ui/TiltGlass";
import { TextReveal } from "@/components/ui/TextReveal";
import {
  Globe,
  MapPin,
  Smartphone,
  ShieldCheck,
  Palette,
  ShoppingBag,
  Bot,
  Check,
  ArrowRight,
  Clock,
  Zap,
  KeyRound,
  UserCheck,
  X,
} from "lucide-react";

const iconConfig: Record<string, { icon: React.ReactNode; color: string; soft: string; group: string }> = {
  Globe: { icon: <Globe className="w-4 h-4" />, color: "#0071e3", soft: "rgba(0,113,227,0.11)", group: "build" },
  Smartphone: { icon: <Smartphone className="w-4 h-4" />, color: "#0fa37c", soft: "rgba(15,163,124,0.11)", group: "build" },
  ShoppingBag: { icon: <ShoppingBag className="w-4 h-4" />, color: "#e11d48", soft: "rgba(225,29,72,0.11)", group: "build" },
  Palette: { icon: <Palette className="w-4 h-4" />, color: "#d97706", soft: "rgba(217,119,6,0.12)", group: "build" },
  MapPin: { icon: <MapPin className="w-4 h-4" />, color: "#5e5ce6", soft: "rgba(94,92,230,0.11)", group: "growth" },
  Bot: { icon: <Bot className="w-4 h-4" />, color: "#5e5ce6", soft: "rgba(94,92,230,0.11)", group: "growth" },
  ShieldCheck: { icon: <ShieldCheck className="w-4 h-4" />, color: "#0071e3", soft: "rgba(0,113,227,0.11)", group: "infra" },
};

const categoryFilters = [
  { id: "all", label: "All (7)" },
  { id: "build", label: "Web & Apps" },
  { id: "growth", label: "AI & Maps" },
  { id: "infra", label: "Cloud IT" },
];

const detailTabs = [
  { id: "deliverables", label: "Deliverables" },
  { id: "process", label: "Roadmap" },
  { id: "fit", label: "Ideal Fit" },
];

export function ServicesMasterDetail() {
  const [group, setGroup] = useState("all");
  const [selectedSlug, setSelectedSlug] = useState(servicesData[0].slug);
  const [detailTab, setDetailTab] = useState("deliverables");

  const filtered =
    group === "all"
      ? servicesData
      : servicesData.filter((s) => (iconConfig[s.iconName]?.group || "build") === group);

  const active =
    filtered.find((s) => s.slug === selectedSlug) || filtered[0] || servicesData[0];
  const meta = iconConfig[active.iconName] || iconConfig.Globe;

  const handleGroupChange = (nextGroup: string) => {
    setGroup(nextGroup);
    const nextList =
      nextGroup === "all"
        ? servicesData
        : servicesData.filter((s) => (iconConfig[s.iconName]?.group || "build") === nextGroup);
    if (nextList.length > 0) {
      setSelectedSlug(nextList[0].slug);
    }
  };

  return (
    <section id="what-we-build" className="py-5 sm:py-7">
      <div className="lg-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4">
          <div>
            <span className="lg-kicker mb-1">What We Build</span>
            <TextReveal
              text="Seven core IT practices. One accountable team."
              as="h2"
              className="lg-section-title"
            />
          </div>
          <SegmentedControl
            ariaLabel="Filter IT services by category"
            options={categoryFilters}
            value={group}
            onChange={handleGroupChange}
          />
        </div>

        <div className="glass-tray space-y-2.5">
          {/* Main Master-Detail Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5">
            {/* Left Vertical Selector */}
            <div className="lg:col-span-5 flex flex-col gap-1.5">
              {filtered.map((svc) => {
                const isSelected = svc.slug === active.slug;
                const ic = iconConfig[svc.iconName] || iconConfig.Globe;
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => {
                      setSelectedSlug(svc.slug);
                      setDetailTab("deliverables");
                    }}
                    className={`lg-tap w-full text-left px-3.5 py-3 rounded-[18px] flex items-center justify-between gap-3 cursor-pointer border transition-colors ${
                      isSelected
                        ? "glass-card-opaque border-[#0071e3]/45"
                        : "bg-white/45 border-transparent hover:bg-white/75"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-9 h-9 rounded-[12px] inline-flex items-center justify-center shrink-0 border border-white/80"
                        style={{ backgroundColor: ic.soft, color: ic.color }}
                      >
                        {ic.icon}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[0.86rem] font-extrabold text-[#0d1220] truncate">
                          {svc.title}
                        </span>
                        <span className="block text-[0.72rem] font-semibold text-[#606d85] tabular-nums">
                          From {svc.startingPrice} &bull; {svc.deliveryTime}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected ? "text-[#0071e3] translate-x-0.5" : "text-[#606d85]/45"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Blueprint Panel */}
            <div className="lg:col-span-7">
              <div
                key={active.slug}
                className="lg-panel-in glass-card-opaque p-5 sm:p-7 h-full flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  {/* Top Badge Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.72rem] font-extrabold"
                      style={{ backgroundColor: meta.soft, color: meta.color }}
                    >
                      {meta.icon}
                      <span>{active.title}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0d1220]/5 text-[0.72rem] font-bold text-[#0d1220] tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#0071e3]" aria-hidden="true" />
                      <span>{active.deliveryTime}</span>
                    </span>
                  </div>

                  {/* Headline & Subhead */}
                  <div>
                    <h3 className="text-[1.35rem] sm:text-[1.65rem] font-extrabold text-[#0d1220] tracking-[-0.036em] leading-[1.1] mb-2">
                      {active.heroHeadline}
                    </h3>
                    <p className="prose-justify text-[0.88rem] text-[#374157] leading-[1.58]">
                      {active.heroSubhead}
                    </p>
                  </div>

                  {/* 3-Stat Mini Bento Row */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="glass-well p-3 text-center">
                      <span className="block text-[0.65rem] font-bold uppercase tracking-[0.05em] text-[#606d85]">
                        Starts At
                      </span>
                      <span className="block text-[1.08rem] sm:text-[1.2rem] font-extrabold text-[#0d1220] tabular-nums mt-0.5">
                        {active.startingPrice}
                      </span>
                    </div>
                    <div className="glass-well p-3 text-center">
                      <span className="block text-[0.65rem] font-bold uppercase tracking-[0.05em] text-[#606d85]">
                        Turnaround
                      </span>
                      <span className="block text-[1.02rem] sm:text-[1.12rem] font-extrabold text-[#5e5ce6] tabular-nums mt-0.5">
                        {active.deliveryTime}
                      </span>
                    </div>
                    <div className="glass-well p-3 text-center">
                      <span className="block text-[0.65rem] font-bold uppercase tracking-[0.05em] text-[#606d85]">
                        Ownership
                      </span>
                      <span className="block text-[1.08rem] sm:text-[1.2rem] font-extrabold text-[#0fa37c] tabular-nums mt-0.5">
                        100%
                      </span>
                    </div>
                  </div>

                  {/* Inner Blueprint Sub-Tabs */}
                  <div>
                    <SegmentedControl
                      ariaLabel="Service blueprint details"
                      options={detailTabs}
                      value={detailTab}
                      onChange={setDetailTab}
                      className="mb-3"
                    />

                    <div key={`${active.slug}-${detailTab}`} className="lg-panel-in glass-well p-4">
                      {detailTab === "deliverables" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {active.deliverables.slice(0, 6).map((d, i) => (
                            <div key={i} className="flex items-start gap-2 text-[0.78rem] font-semibold text-[#0d1220]">
                              <Check className="w-4 h-4 text-[#0fa37c] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{d}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {detailTab === "process" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {active.process.map((st) => (
                            <div key={st.step} className="bg-white/80 border border-white rounded-[14px] p-3">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.05em]" style={{ color: meta.color }}>
                                  Step 0{st.step}
                                </span>
                                <span className="text-[0.68rem] font-bold text-[#606d85] tabular-nums">
                                  {st.days}
                                </span>
                              </div>
                              <p className="text-[0.8rem] font-extrabold text-[#0d1220]">{st.title}</p>
                              <p className="text-[0.74rem] text-[#374157] mt-0.5 leading-[1.45]">{st.desc}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {detailTab === "fit" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[0.78rem]">
                          <div className="space-y-1.5">
                            <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.05em] text-[#0b7a5d] block">
                              Best For
                            </span>
                            {active.whoItIsFor.slice(0, 3).map((item, i) => (
                              <div key={i} className="flex items-start gap-1.5 text-[#0d1220] font-medium">
                                <Check className="w-3.5 h-3.5 text-[#0fa37c] shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                          <div className="space-y-1.5">
                            <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.05em] text-[#606d85] block">
                              Not Needed If
                            </span>
                            {active.whoItIsNotFor.slice(0, 2).map((item, i) => (
                              <div key={i} className="flex items-start gap-1.5 text-[#606d85]">
                                <X className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="pt-3.5 border-t border-[#0d1220]/8 flex flex-wrap items-center justify-between gap-2.5">
                  <Link
                    href={`/services/${active.slug}`}
                    className="lg-tap inline-flex items-center justify-center px-4 min-h-[42px] rounded-full glass-pill-white text-[0.8rem] font-bold text-[#0d1220]"
                  >
                    Full Scope &amp; FAQs
                  </Link>
                  <Link
                    href={`/contact?package=${active.slug}`}
                    className="lg-tap group inline-flex items-center justify-center gap-1.5 px-5 min-h-[42px] rounded-full glass-pill-dark text-white text-[0.8rem] font-bold"
                  >
                    <span>Book This Practice</span>
                    <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 3-Card Trust & Engineering Differentiator Strip */}
          <div className="bento-grid-3">
            <TiltGlass maxTilt={3.5}>
              <div className="glass-card-strong p-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-[12px] bg-[#0071e3]/11 text-[#0071e3] inline-flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.82rem] font-extrabold text-[#0d1220] truncate">Sub-2s 4G Speed</p>
                  <p className="text-[0.72rem] text-[#606d85] truncate">Lighthouse 99/100 mobile tuned</p>
                </div>
              </div>
            </TiltGlass>

            <TiltGlass maxTilt={3.5}>
              <div className="glass-card-strong p-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-[12px] bg-[#0fa37c]/11 text-[#0fa37c] inline-flex items-center justify-center shrink-0">
                  <KeyRound className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.82rem] font-extrabold text-[#0d1220] truncate">Zero Lock-In IP</p>
                  <p className="text-[0.72rem] text-[#606d85] truncate">Full GitHub, DNS &amp; cloud rights</p>
                </div>
              </div>
            </TiltGlass>

            <TiltGlass maxTilt={3.5}>
              <div className="glass-card-strong p-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-[12px] bg-[#5e5ce6]/11 text-[#5e5ce6] inline-flex items-center justify-center shrink-0">
                  <UserCheck className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.82rem] font-extrabold text-[#0d1220] truncate">Direct Architect</p>
                  <p className="text-[0.72rem] text-[#606d85] truncate">Zero middlemen or sales reps</p>
                </div>
              </div>
            </TiltGlass>
          </div>
        </div>
      </div>
    </section>
  );
}
