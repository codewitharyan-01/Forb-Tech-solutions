import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Transparent 4-Step Delivery Process | ForbTech Solutions",
  description:
    "See how ForbTech Solutions takes software, websites, apps, and Google Maps SEO from discovery to production launch in 7 to 10 days.",
};

const processStages = [
  {
    step: "01",
    title: "Discovery",
    timeline: "Day 1",
    color: "#0071e3",
    headline: "Aligning business goals, architecture & KPIs",
    desc: "A focused 15-minute brief on WhatsApp or call to map your target audience, service lines, and technical requirements with zero corporate bloat.",
    clientProvides: [
      "Business profile, target cities & service scope",
      "Primary phone numbers & WhatsApp routing",
      "Reference products or feature expectations",
    ],
    clientReceives: [
      "Recommended technical stack (web, app, AI, or Maps)",
      "Immediate ballpark investment & timeline estimate",
    ],
  },
  {
    step: "02",
    title: "Blueprint",
    timeline: "Day 2",
    color: "#5e5ce6",
    headline: "Locking deliverables, milestones & fixed price",
    desc: "Every screen, integration, and SLA deliverable is documented in plain English. Development commences upon approval of this fixed scope.",
    clientProvides: [
      "Sign-off on the scope blueprint",
      "Brand photos, logo & service pricing details",
      "50% project advance deposit",
    ],
    clientReceives: [
      "Fixed-price agreement with locked delivery date",
      "Clear milestone breakdown & checklist",
    ],
  },
  {
    step: "03",
    title: "Build & QA",
    timeline: "Day 3 - 6",
    color: "#d97706",
    headline: "Handcrafted engineering tuned for real mobile networks",
    desc: "We engineer your platform with Next.js, Tailwind CSS, local schema, and WhatsApp/API integrations, then share a private live staging link to inspect on your phone.",
    clientProvides: [
      "Feedback on the interactive staging preview",
      "Any minor copy, image, or pricing refinements",
    ],
    clientReceives: [
      "Private staging URL accessible on any smartphone",
      "Sub-2s 4G performance & responsive verification",
      "Verified call, WhatsApp, and form conversion flows",
    ],
  },
  {
    step: "04",
    title: "Launch & Handover",
    timeline: "Day 7",
    color: "#0fa37c",
    headline: "Production deployment with 100% ownership transfer",
    desc: "Upon final approval, we connect your custom domain, harden SSL/DNS, submit sitemaps to Google Search Console, and transfer full code and cloud ownership.",
    clientProvides: [
      "Final sign-off on the production staging site",
      "Remaining 50% milestone balance",
    ],
    clientReceives: [
      "Live production launch on your custom domain",
      "Google Search Console & Maps profile verification",
      "100% source code repository transferred to GitHub",
      "30 to 60 days complimentary post-launch warranty",
    ],
  },
];

export default function ProcessPage() {
  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb items={[{ label: "Process" }]} className="mb-6" />

        <div className="glass-tray mb-10">
          <div className="bento-grid-main items-center">
            <div className="glass-card-strong p-6 sm:p-8">
              <span className="lg-kicker mb-2">Predictable Milestones &bull; 7-Day Agile</span>
              <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06] mb-4">
                From concept to production on Google.
              </h1>
              <p className="prose-justify text-[0.95rem] text-[#374157] leading-[1.6]">
                No corporate delays, no opaque agency timelines. Here is the exact 4-stage engineering roadmap we execute from our first chat to your live launch and full source-code handover.
              </p>
            </div>
            <div className="glass-card-opaque p-3">
              <div className="relative aspect-[16/10] w-full rounded-[20px] overflow-hidden">
                <Image
                  src="/images/solutions-ecosystem.jpg"
                  alt="Connected cloud, mobile, web, and local map engineering architecture"
                  fill
                  sizes="(max-width: 1080px) 100vw, 520px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-12">
          {processStages.map((stage) => (
            <div key={stage.step} className="glass-tray">
              <div className="glass-card-strong p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#0d1220]/8 pb-5 mb-5">
                  <div>
                    <span
                      className="lg-kicker block mb-1 tabular-nums"
                      style={{ color: stage.color }}
                    >
                      Stage {stage.step} &bull; {stage.timeline}
                    </span>
                    <h2 className="text-[1.45rem] font-extrabold text-[#0d1220] tracking-[-0.03em]">
                      {stage.title}
                    </h2>
                  </div>
                  <span className="text-[0.76rem] font-bold px-3.5 py-1.5 rounded-full bg-white/80 border border-white text-[#374157] self-start sm:self-center">
                    {stage.headline}
                  </span>
                </div>

                <p className="prose-justify text-[0.9rem] text-[#374157] leading-[1.6] mb-6">
                  {stage.desc}
                </p>

                <div className="bento-grid-2">
                  <div className="glass-well p-5">
                    <span className="lg-kicker text-[#606d85] block mb-3">
                      What we need from you
                    </span>
                    <ul className="space-y-2 text-[0.82rem] text-[#374157]">
                      {stage.clientProvides.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-bold text-[#0d1220]">&bull;</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="glass-subwidget p-5">
                    <span
                      className="lg-kicker block mb-3"
                      style={{ color: stage.color }}
                    >
                      What you receive
                    </span>
                    <ul className="space-y-2 text-[0.82rem] text-[#0d1220] font-medium">
                      {stage.clientReceives.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#0fa37c] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-tray mb-10">
          <SectionHeader
            eyebrow="Communication SLA"
            title="Our operating standards."
            className="px-2 pt-2"
          />
          <div className="bento-grid-3">
            <div className="glass-card-strong p-6">
              <h3 className="text-[1.06rem] font-extrabold text-[#0d1220] mb-2">
                Direct WhatsApp Line
              </h3>
              <p className="prose-justify text-[0.82rem] text-[#374157] leading-[1.56]">
                Communicate directly with principal architect Aryan without slow ticket queues or middlemen.
              </p>
            </div>
            <div className="glass-card-strong p-6">
              <h3 className="text-[1.06rem] font-extrabold text-[#0d1220] mb-2">
                Live Staging Previews
              </h3>
              <p className="prose-justify text-[0.82rem] text-[#374157] leading-[1.56]">
                Continuous staging URLs so you test every layout and workflow live on your own phone.
              </p>
            </div>
            <div className="glass-card-strong p-6">
              <h3 className="text-[1.06rem] font-extrabold text-[#0d1220] mb-2">
                24-Hour Turnaround
              </h3>
              <p className="prose-justify text-[0.82rem] text-[#374157] leading-[1.56]">
                Copy, pricing, or media adjustments requested during warranty are pushed within 24 hours.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <WhatsAppCTA
            size="lg"
            variant="accent"
            label="Start with Stage 01"
            message="Hi Aryan, I'd like to start Discovery for my business."
          />
        </div>
      </div>
    </div>
  );
}
