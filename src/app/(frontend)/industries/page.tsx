import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { industriesData } from "@/content/industries";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ArrowRight, Stethoscope, Utensils, Dumbbell, ShoppingBag, Building2, GraduationCap, Factory } from "lucide-react";

export const metadata: Metadata = {
  title: "Industry Solutions | Built for Local & Enterprise Sectors",
  description:
    "Tailored digital solutions for clinics, restaurants, gyms, retail stores, real estate developers, coaching academies, and industrial B2B manufacturers.",
};

const industryMeta: Record<string, { icon: React.ReactNode; color: string; soft: string }> = {
  clinics: { icon: <Stethoscope className="w-4 h-4" />, color: "#0071e3", soft: "rgba(0,113,227,0.11)" },
  restaurants: { icon: <Utensils className="w-4 h-4" />, color: "#d97706", soft: "rgba(217,119,6,0.12)" },
  gyms: { icon: <Dumbbell className="w-4 h-4" />, color: "#0fa37c", soft: "rgba(15,163,124,0.11)" },
  ecommerce: { icon: <ShoppingBag className="w-4 h-4" />, color: "#5e5ce6", soft: "rgba(94,92,230,0.11)" },
  "real-estate": { icon: <Building2 className="w-4 h-4" />, color: "#0071e3", soft: "rgba(0,113,227,0.11)" },
  education: { icon: <GraduationCap className="w-4 h-4" />, color: "#5e5ce6", soft: "rgba(94,92,230,0.11)" },
  manufacturing: { icon: <Factory className="w-4 h-4" />, color: "#e11d48", soft: "rgba(225,29,72,0.11)" },
};

export default function IndustriesHubPage() {
  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb items={[{ label: "Industries" }]} className="mb-6" />

        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="lg-kicker mb-2" style={{ color: "#5e5ce6" }}>
            Sector Blueprints
          </span>
          <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06]">
            Solutions tailored to how your buyers decide.
          </h1>
          <p className="mt-3.5 prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] prose-readable">
            A medical clinic needs instant appointment booking; an industrial exporter needs downloadable spec catalogs and RFQs. Explore architecture tailored to your sector.
          </p>
        </div>

        <div className="glass-tray">
          <div className="bento-grid-3">
            {industriesData.map((ind) => {
              const meta = industryMeta[ind.slug] || industryMeta["real-estate"];
              return (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="lg-tap lg-hover-lift group glass-card-strong p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div
                      className="w-10 h-10 rounded-[14px] flex items-center justify-center mb-4 border border-white/85"
                      style={{ backgroundColor: meta.soft, color: meta.color }}
                    >
                      {meta.icon}
                    </div>

                    <h2 className="text-[1.18rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-2">
                      {ind.title}
                    </h2>

                    <p className="prose-justify text-[0.82rem] text-[#374157] leading-[1.56] mb-4">
                      {ind.headline}
                    </p>

                    <div className="glass-well p-3.5 text-[0.78rem]">
                      <span className="lg-kicker block mb-1" style={{ color: meta.color }}>
                        Target Outcome
                      </span>
                      <span className="font-semibold text-[#0d1220]">{ind.keyMetric}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#0d1220]/8 flex items-center justify-between gap-2 text-[0.76rem] font-bold">
                    <span className="text-[#606d85] truncate">Proof: {ind.exampleProjectName}</span>
                    <span className="inline-flex items-center gap-1 shrink-0" style={{ color: meta.color }}>
                      <span>Blueprint</span>
                      <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
