import React from "react";
import Link from "next/link";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { CostEstimator } from "@/components/ui/CostEstimator";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AppleDeviceFrame } from "@/components/ui/AppleDeviceFrame";
import { LiveStatusPill } from "@/components/ui/LiveStatusPill";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ParallaxLayer } from "@/components/ui/ParallaxLayer";
import { HeroCapabilityTabs } from "@/components/sections/HeroCapabilityTabs";
import { StickyStoryDeck } from "@/components/sections/StickyStoryDeck";
import { StudioShowcaseReel } from "@/components/sections/StudioShowcaseReel";
import { EnterprisePractices } from "@/components/sections/EnterprisePractices";
import { AppleWorkShowcase } from "@/components/sections/AppleWorkShowcase";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { ArrowRight, ShieldCheck, Clock, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col relative pb-8">
      {/* HERO BENTO TRAY */}
      <section id="top" className="pt-5 sm:pt-7 pb-8 sm:pb-12">
        <div className="lg-container">
          <div className="glass-tray">
            <div className="bento-grid-hero items-stretch">
              {/* Left Hero Copy Capsule */}
              <div className="glass-card-strong p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <LiveStatusPill />

                  <TextReveal
                    text="Software, Web & IT Solutions Engineered to Scale."
                    as="h1"
                    staggerMs={42}
                    className="text-[clamp(2.05rem,4.3vw,3.4rem)] font-extrabold text-[#0d1220] tracking-[-0.044em] leading-[1.03]"
                  />

                  <HeroCapabilityTabs />
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <WhatsAppCTA
                      size="lg"
                      variant="accent"
                      label="Consult Founder"
                      message="Hi Aryan, I'd like to discuss a software, website, app, or IT solution for my company."
                    />
                    <Link
                      href="#interactive-showcase"
                      className="lg-tap group inline-flex items-center justify-center gap-1.5 px-5 min-h-[48px] rounded-full glass-pill-white text-[0.88rem] font-semibold text-[#0d1220]"
                    >
                      <span>Explore Live Work</span>
                      <ArrowRight className="w-4 h-4 lg-arrow" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="glass-well px-4 py-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.75rem] font-semibold text-[#374157]">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0071e3]" aria-hidden="true" />
                      Fixed scope SLA
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#5e5ce6]" aria-hidden="true" />
                      7-day agile delivery
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-[#0fa37c]" aria-hidden="true" />
                      100% IP &amp; code ownership
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Interactive Live Preview Capsule with Scroll Parallax */}
              <ParallaxLayer speed={-0.05} className="glass-card p-4 sm:p-5 flex flex-col justify-center">
                <AppleDeviceFrame />
              </ParallaxLayer>
            </div>

            {/* Nested Metrics Strip Tray with Animated Counters */}
            <div className="mt-3.5 bento-grid-4">
              <div className="glass-card lg-hover-subtle px-5 py-4 flex items-center justify-between gap-3">
                <span className="text-[0.78rem] font-semibold text-[#374157]">Live builds</span>
                <span className="text-[1.45rem] font-extrabold tracking-[-0.04em] text-[#0d1220] tabular-nums">
                  <AnimatedNumber value={6} suffix="+" />
                </span>
              </div>
              <div className="glass-card lg-hover-subtle px-5 py-4 flex items-center justify-between gap-3">
                <span className="text-[0.78rem] font-semibold text-[#374157]">Launch time</span>
                <span className="text-[1.45rem] font-extrabold tracking-[-0.04em] text-[#5e5ce6] tabular-nums">
                  <AnimatedNumber value={7} suffix=" Days" />
                </span>
              </div>
              <div className="glass-card lg-hover-subtle px-5 py-4 flex items-center justify-between gap-3">
                <span className="text-[0.78rem] font-semibold text-[#374157]">4G mobile load</span>
                <span className="text-[1.45rem] font-extrabold tracking-[-0.04em] text-[#0071e3] tabular-nums">
                  <AnimatedNumber value={2.0} decimals={1} prefix="< " suffix="s" />
                </span>
              </div>
              <div className="glass-card lg-hover-subtle px-5 py-4 flex items-center justify-between gap-3">
                <span className="text-[0.78rem] font-semibold text-[#374157]">IP ownership</span>
                <span className="text-[1.45rem] font-extrabold tracking-[-0.04em] text-[#0fa37c] tabular-nums">
                  <AnimatedNumber value={100} suffix="%" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 · STICKY LAYER-BY-LAYER STORYTELLING STACK */}
      <StickyStoryDeck />

      {/* 02 · STUDIO SHOWCASE REEL */}
      <StudioShowcaseReel />

      {/* 03 · IT SERVICE PRACTICES */}
      <EnterprisePractices />

      {/* 04 · EXPANDABLE TILE SHOWCASE: PRODUCTION WORK */}
      <div id="interactive-showcase">
        <ScrollReveal>
          <AppleWorkShowcase />
        </ScrollReveal>
      </div>

      {/* 05 · DUAL-LINE TRANSIT TECH MARQUEE */}
      <TechMarquee />

      {/* 06 · INTERACTIVE COST ESTIMATOR */}
      <section className="py-10 sm:py-14">
        <div className="lg-container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="06 · Pricing Calculator"
              title="Transparent investment. Before we even speak."
              subhead="Configure your IT scope and receive an honest ballpark range instantly."
              rightSlot={
                <Link
                  href="/pricing"
                  className="lg-tap group inline-flex items-center gap-1.5 glass-pill-white px-4 min-h-[40px] text-[0.8rem] font-semibold text-[#0d1220]"
                >
                  <span>Full pricing tiers</span>
                  <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                </Link>
              }
            />
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <CostEstimator />
          </ScrollReveal>
        </div>
      </section>

      {/* 07 · FINAL LEAD CAPTURE BENTO */}
      <section id="quote-section" className="py-10 sm:py-14">
        <div className="lg-container">
          <ScrollReveal>
            <div className="glass-tray">
              <div className="bento-grid-main items-stretch">
                <div className="glass-card-strong p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <span className="lg-kicker mb-2.5">Direct Architect Contact</span>
                    <TextReveal
                      text="Ready to build something fast and lasting?"
                      as="h2"
                      className="text-[clamp(1.65rem,3vw,2.35rem)] font-extrabold text-[#0d1220] tracking-[-0.038em] leading-[1.08] mb-3"
                    />
                    <p className="prose-justify text-[0.92rem] text-[#374157] leading-[1.6] max-w-[48ch]">
                      Skip agency middlemen and talk directly with founder Aryan. You receive a clear, fixed-scope technical blueprint and exact delivery timeline within 24 hours.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="glass-subwidget p-5">
                      <span className="font-bold text-[0.9rem] text-[#0d1220] block mb-1">
                        WhatsApp (Fastest Response)
                      </span>
                      <p className="text-[0.8rem] text-[#606d85] mb-3.5 leading-[1.5]">
                        Share project notes, requirements, or technical questions directly with Aryan.
                      </p>
                      <WhatsAppCTA size="md" variant="primary" label="Chat with Aryan on WhatsApp" />
                    </div>

                    <div className="glass-well px-5 py-3.5">
                      <span className="font-bold text-[0.84rem] text-[#0d1220] block">
                        Fixed Quote Guarantee
                      </span>
                      <p className="text-[0.78rem] text-[#606d85]">
                        The agreed blueprint is the exact price you pay. Never surprise fees.
                      </p>
                    </div>
                  </div>
                </div>

                <QuoteForm />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
