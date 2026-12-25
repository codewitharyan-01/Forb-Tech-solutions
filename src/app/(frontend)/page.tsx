import React from "react";
import Link from "next/link";
import { testimonialsData } from "@/content/testimonials";
import { siteConfig } from "@/content/siteConfig";
import { HeroCommandStage } from "@/components/sections/HeroCommandStage";
import { StickyStoryDeck } from "@/components/sections/StickyStoryDeck";
import { ServicesMasterDetail } from "@/components/sections/ServicesMasterDetail";
import { LiveClientWorkSection } from "@/components/sections/LiveClientWorkSection";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { CostEstimator } from "@/components/ui/CostEstimator";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ParallaxLayer } from "@/components/ui/ParallaxLayer";
import { TiltGlass } from "@/components/ui/TiltGlass";
import { TextReveal } from "@/components/ui/TextReveal";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { ArrowRight, Star, Phone, Mail, MapPin, ShieldCheck } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col relative pb-4">
      {/* 1. CENTERED COMMAND HERO + PARALLAX VIDEO STAGE */}
      <ParallaxLayer speed={0.035}>
        <HeroCommandStage />
      </ParallaxLayer>

      {/* 2. COMPACT ANIMATED METRICS RIBBON */}
      <section className="py-2.5">
        <div className="lg-container">
          <div className="glass-tray">
            <div className="bento-grid-4">
              <TiltGlass maxTilt={3.5}>
                <div className="glass-card-strong px-5 py-3.5 flex items-center justify-between gap-2">
                  <span className="text-[0.8rem] font-semibold text-[#374157]">Live Builds</span>
                  <span className="text-[1.45rem] font-extrabold tracking-[-0.04em] text-[#0d1220] tabular-nums">
                    <AnimatedNumber value={6} suffix="+" />
                  </span>
                </div>
              </TiltGlass>
              <TiltGlass maxTilt={3.5}>
                <div className="glass-card-strong px-5 py-3.5 flex items-center justify-between gap-2">
                  <span className="text-[0.8rem] font-semibold text-[#374157]">Avg. Launch</span>
                  <span className="text-[1.45rem] font-extrabold tracking-[-0.04em] text-[#5e5ce6] tabular-nums">
                    <AnimatedNumber value={7} suffix=" Days" />
                  </span>
                </div>
              </TiltGlass>
              <TiltGlass maxTilt={3.5}>
                <div className="glass-card-strong px-5 py-3.5 flex items-center justify-between gap-2">
                  <span className="text-[0.8rem] font-semibold text-[#374157]">4G Load</span>
                  <span className="text-[1.45rem] font-extrabold tracking-[-0.04em] text-[#0071e3] tabular-nums">
                    <AnimatedNumber value={2.0} decimals={1} prefix="< " suffix="s" />
                  </span>
                </div>
              </TiltGlass>
              <TiltGlass maxTilt={3.5}>
                <div className="glass-card-strong px-5 py-3.5 flex items-center justify-between gap-2">
                  <span className="text-[0.8rem] font-semibold text-[#374157]">IP Ownership</span>
                  <span className="text-[1.45rem] font-extrabold tracking-[-0.04em] text-[#0fa37c] tabular-nums">
                    <AnimatedNumber value={100} suffix="%" />
                  </span>
                </div>
              </TiltGlass>
            </div>
          </div>
        </div>
      </section>

      {/* 3. REVERSIBLE STICKY LAYER-BY-LAYER STACK */}
      <StickyStoryDeck />

      {/* 4. UPGRADED WHAT WE BUILD (FILTERS, SUB-TABS, STATS & 3D TILT STRIP) */}
      <ParallaxLayer speed={-0.02}>
        <ScrollReveal>
          <ServicesMasterDetail />
        </ScrollReveal>
      </ParallaxLayer>

      {/* 5. UPGRADED LIVE CLIENT WORK (SPOTLIGHT + FILTER + 3D TILT GRID) */}
      <ScrollReveal>
        <LiveClientWorkSection />
      </ScrollReveal>

      {/* 6. DUAL-LINE TRANSIT TECH MARQUEE */}
      <TechMarquee />

      {/* 7. INTERACTIVE COST ESTIMATOR */}
      <section className="py-5 sm:py-6">
        <div className="lg-container">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-3.5">
              <div>
                <span className="lg-kicker mb-1">Instant Estimate</span>
                <TextReveal
                  text="Transparent pricing before we talk."
                  as="h2"
                  className="lg-section-title"
                />
              </div>
              <Link
                href="/pricing"
                className="lg-tap group inline-flex items-center gap-1 text-[0.8rem] font-bold text-[#0071e3] self-start sm:self-auto"
              >
                <span>Compare packages</span>
                <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={60}>
            <CostEstimator />
          </ScrollReveal>
        </div>
      </section>

      {/* 8. CLIENT VOICES + DIRECT LAUNCH SPLIT */}
      <section className="py-5 sm:py-6">
        <div className="lg-container space-y-3">
          <ScrollReveal>
            <div className="glass-tray">
              <div className="bento-grid-3">
                {testimonialsData.slice(0, 3).map((t) => (
                  <TiltGlass key={t.id} maxTilt={3.5} className="h-full">
                    <div className="glass-card-strong p-5 h-full flex flex-col justify-between gap-3.5">
                      <div>
                        <div className="flex items-center gap-0.5 text-[#d97706] mb-2">
                          {[...Array(t.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          ))}
                        </div>
                        <p className="text-[0.82rem] text-[#0d1220] leading-[1.52]">
                          &ldquo;{t.quote}&rdquo;
                        </p>
                      </div>
                      <div className="pt-2.5 border-t border-[#0d1220]/8">
                        <p className="text-[0.82rem] font-extrabold text-[#0d1220]">{t.name}</p>
                        <p className="text-[0.72rem] font-medium text-[#606d85]">
                          {t.business} &bull; {t.location}
                        </p>
                      </div>
                    </div>
                  </TiltGlass>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={60}>
            <div id="quote-section" className="glass-tray">
              <div className="bento-grid-main items-stretch">
                <div className="glass-card-strong p-6 flex flex-col justify-between gap-4">
                  <div>
                    <span className="lg-kicker mb-1.5">Direct Founder Line</span>
                    <TextReveal
                      text="Talk straight to the engineer building your product."
                      as="h2"
                      className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold text-[#0d1220] tracking-[-0.036em] leading-[1.08] mb-2"
                    />
                    <p className="prose-justify text-[0.86rem] text-[#374157] leading-[1.56]">
                      No sales reps or slow ticket chains. Share your idea and receive a clear, fixed-price blueprint within 24 hours.
                    </p>
                  </div>

                  <div className="glass-well p-4 space-y-2 text-[0.82rem] font-semibold text-[#0d1220]">
                    <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2.5 hover:text-[#0071e3]">
                      <Phone className="w-4 h-4 text-[#0071e3] shrink-0" aria-hidden="true" />
                      <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                    </a>
                    <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2.5 hover:text-[#5e5ce6]">
                      <Mail className="w-4 h-4 text-[#5e5ce6] shrink-0" aria-hidden="true" />
                      <span>{siteConfig.email}</span>
                    </a>
                    <div className="flex items-center gap-2.5 text-[#374157]">
                      <MapPin className="w-4 h-4 text-[#0fa37c] shrink-0" aria-hidden="true" />
                      <span>{siteConfig.addressLocality}, Gujarat</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <WhatsAppCTA size="md" variant="accent" label="Chat on WhatsApp" />
                    <span className="inline-flex items-center gap-1.5 text-[0.74rem] font-bold text-[#606d85]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0fa37c]" aria-hidden="true" />
                      100% Ownership Guarantee
                    </span>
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
