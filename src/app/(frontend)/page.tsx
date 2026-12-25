import React from "react";
import Link from "next/link";
import { industriesData } from "@/content/industries";
import { pricingPackages } from "@/content/pricing";
import { testimonialsData } from "@/content/testimonials";
import { faqsData } from "@/content/faqs";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Accordion } from "@/components/ui/Accordion";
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
import { CompanyStoryChapters } from "@/components/sections/CompanyStoryChapters";
import { AppleBentoGrid } from "@/components/sections/AppleBentoGrid";
import { StudioShowcaseReel } from "@/components/sections/StudioShowcaseReel";
import { EnterprisePractices } from "@/components/sections/EnterprisePractices";
import { DeliveryPipelines } from "@/components/sections/DeliveryPipelines";
import { AppleWorkShowcase } from "@/components/sections/AppleWorkShowcase";
import { TechMarquee } from "@/components/sections/TechMarquee";
import {
  ChevronRight,
  Check,
  Stethoscope,
  Utensils,
  Dumbbell,
  ShoppingBag,
  Building2,
  GraduationCap,
  Factory,
  ArrowRight,
  ShieldCheck,
  Clock,
  Zap,
} from "lucide-react";

const industryMeta: Record<string, { icon: React.ReactNode; color: string; soft: string }> = {
  clinics: {
    icon: <Stethoscope className="w-4 h-4" />,
    color: "#0071e3",
    soft: "rgba(0, 113, 227, 0.11)",
  },
  restaurants: {
    icon: <Utensils className="w-4 h-4" />,
    color: "#d97706",
    soft: "rgba(217, 119, 6, 0.12)",
  },
  gyms: {
    icon: <Dumbbell className="w-4 h-4" />,
    color: "#0fa37c",
    soft: "rgba(15, 163, 124, 0.11)",
  },
  ecommerce: {
    icon: <ShoppingBag className="w-4 h-4" />,
    color: "#5e5ce6",
    soft: "rgba(94, 92, 230, 0.11)",
  },
  "real-estate": {
    icon: <Building2 className="w-4 h-4" />,
    color: "#0071e3",
    soft: "rgba(0, 113, 227, 0.11)",
  },
  education: {
    icon: <GraduationCap className="w-4 h-4" />,
    color: "#5e5ce6",
    soft: "rgba(94, 92, 230, 0.11)",
  },
  manufacturing: {
    icon: <Factory className="w-4 h-4" />,
    color: "#e11d48",
    soft: "rgba(225, 29, 72, 0.11)",
  },
};

const processSteps = [
  {
    stage: "01",
    title: "Discovery",
    day: "Day 1",
    color: "#0071e3",
    desc: "A quick 15-minute brief to align architecture, target locality, and business KPIs.",
  },
  {
    stage: "02",
    title: "Blueprint",
    day: "Day 2",
    color: "#5e5ce6",
    desc: "A fixed-price scope document listing every deliverable upfront. Work begins upon approval.",
  },
  {
    stage: "03",
    title: "Build & QA",
    day: "Day 3–6",
    color: "#d97706",
    desc: "Handcrafted Next.js, app, and SEO engineering verified on a live preview link on your phone.",
  },
  {
    stage: "04",
    title: "Live Launch",
    day: "Day 7 Live",
    color: "#0fa37c",
    desc: "Domain connected, Google search index submitted, and 100% source code ownership transferred.",
  },
];

export default function HomePage() {
  const homeFaqs = faqsData.slice(0, 5);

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

              {/* Right Interactive Live Preview Capsule */}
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

      {/* 01 · STORYTELLING CHAPTERS (4-STEP EVOLUTION) */}
      <CompanyStoryChapters />

      {/* 02 · ASYMMETRIC BENTO GRID: CORE ARCHITECTURE */}
      <ScrollReveal>
        <AppleBentoGrid />
      </ScrollReveal>

      {/* 02 · STUDIO SHOWCASE REEL (GENERATED STUDIO VISUALS + INTERACTIVE CHAPTERS) */}
      <StudioShowcaseReel />

      {/* 03 · ENTERPRISE & SME IT SERVICE PRACTICES */}
      <EnterprisePractices />

      {/* 04 · INTERACTIVE 4-STEP DELIVERY PIPELINES */}
      <DeliveryPipelines />

      {/* 05 · EXPANDABLE TILE SHOWCASE: PRODUCTION WORK */}
      <div id="interactive-showcase">
        <ScrollReveal>
          <AppleWorkShowcase />
        </ScrollReveal>
      </div>

      {/* 06 · DUAL-LINE TRANSIT TECH MARQUEE */}
      <TechMarquee />

      {/* 07 · INTERACTIVE COST ESTIMATOR */}
      <section className="py-10 sm:py-14">
        <div className="lg-container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="07 · Pricing Calculator"
              title="Transparent investment. Before we even speak."
              subhead="Configure your IT scope and receive an honest ballpark range instantly."
            />
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <CostEstimator />
          </ScrollReveal>
        </div>
      </section>

      {/* 08 · SECTOR BLUEPRINTS (INDUSTRIES) */}
      <section className="py-10 sm:py-14">
        <div className="lg-container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="08 · Sector Blueprint"
              accentColor="#5e5ce6"
              title="Tailored for real industry workflows."
              subhead="Specialized digital architecture built for clinics, restaurants, gyms, retailers, real estate, and B2B manufacturers."
              rightSlot={
                <Link
                  href="/industries"
                  className="lg-tap group inline-flex items-center gap-1.5 glass-pill-white px-4 min-h-[40px] text-[0.8rem] font-semibold text-[#0d1220]"
                >
                  <span>All industries</span>
                  <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                </Link>
              }
            />
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="glass-tray">
              <div className="bento-grid-4">
                {industriesData.map((ind) => {
                  const meta = industryMeta[ind.slug] || {
                    icon: <Building2 className="w-4 h-4" />,
                    color: "#0071e3",
                    soft: "rgba(0, 113, 227, 0.11)",
                  };
                  return (
                    <Link
                      key={ind.slug}
                      href={`/industries/${ind.slug}`}
                      className="lg-tap lg-hover-lift group glass-card-strong p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div
                          className="w-10 h-10 rounded-[14px] flex items-center justify-center mb-3.5 border border-white/80"
                          style={{ backgroundColor: meta.soft, color: meta.color }}
                        >
                          {meta.icon}
                        </div>
                        <h3 className="text-[1.06rem] font-extrabold text-[#0d1220] tracking-[-0.025em] mb-1.5">
                          {ind.title}
                        </h3>
                        <p className="text-[0.8rem] text-[#374157] leading-[1.52]">
                          {ind.shortDesc}
                        </p>
                      </div>
                      <div
                        className="pt-3 border-t border-[#0d1220]/8 flex items-center justify-between text-[0.75rem] font-bold"
                        style={{ color: meta.color }}
                      >
                        <span>Blueprint</span>
                        <ChevronRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 09 · 4-STAGE METHODOLOGY */}
      <section className="py-10 sm:py-14">
        <div className="lg-container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="09 · Methodology"
              accentColor="#0fa37c"
              title="From concept to production in 7 days."
              subhead="A disciplined four-stage engineering roadmap with continuous milestone visibility."
            />
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="glass-tray">
              <div className="bento-grid-4">
                {processSteps.map((step) => (
                  <div
                    key={step.stage}
                    className="glass-card-strong lg-hover-lift p-5 sm:p-6 flex flex-col justify-between gap-5"
                  >
                    <div>
                      <span
                        className="text-[0.72rem] font-extrabold uppercase tracking-[0.06em] block mb-2 tabular-nums"
                        style={{ color: step.color }}
                      >
                        Stage {step.stage}
                      </span>
                      <h3 className="text-[1.22rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-2">
                        {step.title}
                      </h3>
                      <p className="prose-justify text-[0.82rem] text-[#374157] leading-[1.56]">
                        {step.desc}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#0d1220]/8 flex items-center justify-between">
                      <span
                        className="text-[0.74rem] font-extrabold tabular-nums"
                        style={{ color: step.color }}
                      >
                        {step.day}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 10 · TRANSPARENT PRICING PACKAGES */}
      <section className="py-10 sm:py-14">
        <div className="lg-container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="10 · Engagement Tiers"
              title="Predictable investment. Zero retainers."
              subhead="Compare fixed-price engagement tiers built for startups, SMEs, and growing brands."
              rightSlot={
                <Link
                  href="/pricing"
                  className="lg-tap group inline-flex items-center gap-1.5 glass-pill-white px-4 min-h-[40px] text-[0.8rem] font-semibold text-[#0d1220]"
                >
                  <span>Compare all tiers</span>
                  <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                </Link>
              }
            />
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="glass-tray">
              <div className="bento-grid-3">
                {pricingPackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`p-6 sm:p-7 flex flex-col justify-between gap-6 lg-hover-lift ${
                      pkg.highlight
                        ? "glass-card-opaque border-[#0071e3]/45"
                        : "glass-card-strong"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="text-[1.28rem] font-extrabold text-[#0d1220] tracking-[-0.03em]">
                          {pkg.name}
                        </h3>
                        {pkg.highlight && (
                          <span className="shrink-0 text-[0.68rem] font-bold px-2.5 py-1 rounded-full glass-pill-accent text-white">
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="text-[0.8rem] text-[#606d85] leading-[1.48] mb-5">
                        {pkg.tagline}
                      </p>

                      <div className="glass-well p-4 mb-5">
                        <span className="lg-kicker text-[#606d85]">Starts at</span>
                        <p className="text-[2rem] font-extrabold tracking-[-0.04em] text-[#0d1220] mt-0.5 tabular-nums leading-[1.08]">
                          {pkg.startingPrice}
                        </p>
                      </div>

                      <ul className="space-y-2.5 text-[0.82rem] text-[#0d1220]">
                        {pkg.features.slice(0, 4).map((f, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#0fa37c] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={`/pricing#${pkg.id}`}
                      className={`lg-tap group inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full text-[0.82rem] font-semibold ${
                        pkg.highlight
                          ? "glass-pill-accent text-white"
                          : "glass-pill-dark text-white"
                      }`}
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 11 · TESTIMONIALS */}
      <section className="py-10 sm:py-14">
        <div className="lg-container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="11 · Feedback"
              accentColor="#d97706"
              title="Trusted by business owners."
              subhead="Authentic feedback from verified client launches."
            />
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="glass-tray">
              <div className="bento-grid-3">
                {testimonialsData.slice(0, 3).map((item) => (
                  <TestimonialCard key={item.id} testimonial={item} />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 12 · FAQ */}
      <section className="py-10 sm:py-14">
        <div className="lg-container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="12 · Questions"
              title="Common inquiries. Answered clearly."
              subhead="Honest details on code ownership, domain transfers, and launch timelines."
              rightSlot={
                <Link
                  href="/faq"
                  className="lg-tap group inline-flex items-center gap-1.5 glass-pill-white px-4 min-h-[40px] text-[0.8rem] font-semibold text-[#0d1220]"
                >
                  <span>All FAQs</span>
                  <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                </Link>
              }
            />
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <Accordion
              items={homeFaqs.map((f) => ({ id: f.id, question: f.question, answer: f.answer }))}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* 13 · FINAL LEAD CAPTURE BENTO */}
      <section id="quote-section" className="py-10 sm:py-14">
        <div className="lg-container">
          <ScrollReveal>
            <div className="glass-tray">
              <div className="bento-grid-main items-stretch">
                <div className="glass-card-strong p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <span className="lg-kicker mb-2.5">Direct Architect Contact</span>
                    <h2 className="text-[clamp(1.65rem,3vw,2.35rem)] font-extrabold text-[#0d1220] tracking-[-0.038em] leading-[1.08] mb-3">
                      Ready to build something fast and lasting?
                    </h2>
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
