import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Check, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Founder Aryan & ForbTech Solutions | IT Engineering Partner",
  description:
    "Learn about Aryan, founder of ForbTech Solutions. Enterprise-rigor web platforms, apps, AI automation, Google Maps SEO, and IT infrastructure with 100% ownership.",
};

const principles = [
  {
    num: "01",
    title: "100% Ownership",
    color: "#0071e3",
    desc: "Your domain, cloud accounts, and every line of source code belong to you from launch day.",
  },
  {
    num: "02",
    title: "4G Speed First",
    color: "#5e5ce6",
    desc: "Software engineered to paint under 2.0 seconds on standard mobile networks without bloat.",
  },
  {
    num: "03",
    title: "Fixed Estimates",
    color: "#d97706",
    desc: "Scope is locked before deposit. The blueprint price agreed upfront is the exact price you pay.",
  },
  {
    num: "04",
    title: "Direct Architect",
    color: "#0fa37c",
    desc: "Zero middlemen. Straight engineering answers and staging previews directly on WhatsApp.",
  },
];

export default function AboutPage() {
  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb items={[{ label: "About" }]} className="mb-6" />

        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="lg-kicker mb-2">Company &amp; Leadership &bull; Gujarat</span>
          <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06]">
            Enterprise engineering clarity. Direct founder accountability.
          </h1>
          <p className="mt-3.5 prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] prose-readable">
            ForbTech Solutions bridges the gap between bloated legacy IT agencies and modern software engineering — delivering fast web platforms, mobile apps, Google Maps growth, and AI automation.
          </p>
        </div>

        <div className="glass-tray mb-12">
          <div className="bento-grid-main items-stretch">
            <div className="glass-card-strong p-6 sm:p-8 space-y-5">
              <h2 className="text-[1.35rem] font-extrabold tracking-[-0.03em] text-[#0d1220]">
                Why ForbTech Solutions Exists
              </h2>
              <p className="prose-justify text-[0.9rem] text-[#374157] leading-[1.62]">
                Across Ahmedabad, Surat, Vadodara, Rajkot, and beyond, ambitious businesses invest heavily in digital growth only to get stuck with slow templates, opaque hourly billing, or agencies that lock down domains and code behind recurring retainers.
              </p>
              <div className="glass-well p-4 space-y-2.5 text-[0.84rem] text-[#0d1220] font-medium">
                <div className="flex items-start gap-2.5">
                  <span className="text-[#0071e3] font-extrabold tabular-nums">01</span>
                  <span>Transparent, fixed-scope architecture before a single line of code is billed.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-[#5e5ce6] font-extrabold tabular-nums">02</span>
                  <span>Modern React, Next.js, Cloud &amp; AI systems built for real-world 4G performance.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-[#0fa37c] font-extrabold tabular-nums">03</span>
                  <span>Complete source code, GitHub repository, DNS, and cloud ownership transferred to you.</span>
                </div>
              </div>
              <p className="prose-justify text-[0.9rem] text-[#374157] leading-[1.62]">
                You work directly with the principal engineer designing and deploying your software — combining institutional IT discipline with rapid 7-day execution.
              </p>
            </div>

            <div className="glass-card-opaque p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="relative aspect-[16/10] w-full rounded-[18px] overflow-hidden border border-[#0d1220]/8">
                  <Image
                    src="/images/hero-studio-glass.jpg"
                    alt="ForbTech Solutions engineering studio workspace"
                    fill
                    sizes="(max-width: 1080px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>

                <div className="flex items-center gap-3.5 pb-4 border-b border-[#0d1220]/8">
                  <div className="w-12 h-12 rounded-full glass-pill-dark flex items-center justify-center font-extrabold text-lg shrink-0 text-white">
                    A
                  </div>
                  <div>
                    <h3 className="text-[1rem] font-extrabold text-[#0d1220] tracking-[-0.02em]">
                      Aryan
                    </h3>
                    <p className="text-[0.76rem] font-semibold text-[#606d85]">
                      Founder &amp; Principal Solutions Architect &bull; Gujarat
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-[0.8rem] font-semibold text-[#0d1220]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#0fa37c] shrink-0" />
                    <span>Direct WhatsApp channel on every active project</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#0071e3] shrink-0" />
                    <span>100% client ownership of code, domain &amp; cloud</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#5e5ce6] shrink-0" />
                    <span>6+ verified live production deployments</span>
                  </div>
                </div>
              </div>

              <WhatsAppCTA
                size="md"
                variant="accent"
                label="Chat with Aryan"
                message="Hi Aryan, I read about ForbTech Solutions and would like to discuss a project."
                className="w-full"
              />
            </div>
          </div>
        </div>

        <div className="mb-12">
          <SectionHeader
            eyebrow="Operating Principles"
            title="The standards we engineer by."
            subhead="Every technical and business decision is measured against four commitments."
          />

          <div className="glass-tray">
            <div className="bento-grid-4">
              {principles.map((p) => (
                <div key={p.num} className="glass-card-strong p-6">
                  <span
                    className="lg-kicker block mb-2 tabular-nums"
                    style={{ color: p.color }}
                  >
                    {p.num}
                  </span>
                  <h3 className="text-[1.08rem] font-extrabold text-[#0d1220] tracking-[-0.025em] mb-2">
                    {p.title}
                  </h3>
                  <p className="prose-justify text-[0.82rem] text-[#374157] leading-[1.56]">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-tray">
          <div className="glass-card-opaque p-7 sm:p-10 text-center">
            <h2 className="text-[1.45rem] sm:text-[1.8rem] font-extrabold text-[#0d1220] tracking-[-0.032em] mb-2.5">
              Inspect our verified live deployments.
            </h2>
            <p className="text-[0.88rem] text-[#374157] mb-6 max-w-lg mx-auto leading-[1.58]">
              Test real production websites built by ForbTech Solutions for speed and mobile usability.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/work"
                className="lg-tap group inline-flex items-center gap-1.5 px-5 min-h-[44px] rounded-full glass-pill-dark text-white text-[0.84rem] font-semibold"
              >
                <span>View live projects</span>
                <ArrowRight className="w-4 h-4 lg-arrow" aria-hidden="true" />
              </Link>
              <WhatsAppCTA size="md" variant="pill" label="Chat with Aryan" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
