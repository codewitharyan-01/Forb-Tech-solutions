"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Check, ArrowRight, Zap, MapPin, Smartphone, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";

interface StackCard {
  num: string;
  eyebrow: string;
  title: string;
  desc: string;
  metricValue: number;
  metricPrefix?: string;
  metricSuffix: string;
  metricLabel: string;
  accent: string;
  soft: string;
  icon: React.ReactNode;
  points: string[];
  href: string;
  cta: string;
}

const stackCards: StackCard[] = [
  {
    num: "01",
    eyebrow: "Speed Architecture",
    title: "Built to load in under 2 seconds on real 4G.",
    desc: "Over 78% of your customers browse on mobile data. We eliminate bloated templates and heavy plugins so your platform paints instantaneously on any smartphone.",
    metricValue: 99,
    metricSuffix: "/100",
    metricLabel: "Lighthouse Performance",
    accent: "#0071e3",
    soft: "rgba(0, 113, 227, 0.11)",
    icon: <Zap className="w-5 h-5" aria-hidden="true" />,
    points: [
      "0.6s First Contentful Paint & 0.00 layout shift",
      "Next.js 16 static & edge CDN architecture",
      "Tested on budget Android devices across Gujarat",
    ],
    href: "/services/website-development",
    cta: "Explore Web Engineering",
  },
  {
    num: "02",
    eyebrow: "Local Search & Maps",
    title: "Rank #1 on Google Maps without daily ad spend.",
    desc: "When nearby buyers search for your service, your business appears in the top 3-pack with verified credentials, geotagged photos, and 1-tap call & WhatsApp actions.",
    metricValue: 3,
    metricPrefix: "Top ",
    metricSuffix: "",
    metricLabel: "Google Maps Pack",
    accent: "#5e5ce6",
    soft: "rgba(94, 92, 230, 0.11)",
    icon: <MapPin className="w-5 h-5" aria-hidden="true" />,
    points: [
      "Structured LocalBusiness JSON-LD schema built in",
      "City-targeted SEO pages for Ahmedabad, Surat, Vadodara & Rajkot",
      "1-tap review QR funnels to grow 5-star ratings",
    ],
    href: "/services/google-business-profile",
    cta: "Explore Maps SEO",
  },
  {
    num: "03",
    eyebrow: "Apps, AI & WhatsApp",
    title: "Automate leads and keep 100% of your margins.",
    desc: "Replace messy spreadsheets and 30% aggregator commissions with custom mobile portals, WhatsApp AI assistants, and itemized 1-tap WhatsApp ordering flows.",
    metricValue: 0,
    metricSuffix: "%",
    metricLabel: "Aggregator Commission",
    accent: "#0fa37c",
    soft: "rgba(15, 163, 124, 0.11)",
    icon: <Smartphone className="w-5 h-5" aria-hidden="true" />,
    points: [
      "24/7 WhatsApp AI bots trained on your pricing & FAQs",
      "Custom Android, iOS & admin operations portals",
      "Direct UPI & payment gateway checkout integration",
    ],
    href: "/services/ai-automation",
    cta: "Explore AI & Apps",
  },
  {
    num: "04",
    eyebrow: "Absolute Independence",
    title: "100% source code & IP ownership from launch day.",
    desc: "Agencies lock domains and files behind monthly retainers. With ForbTech Solutions, every GitHub repository, DNS record, and cloud server belongs strictly to you.",
    metricValue: 100,
    metricSuffix: "%",
    metricLabel: "Client Code Ownership",
    accent: "#d97706",
    soft: "rgba(217, 119, 6, 0.12)",
    icon: <ShieldCheck className="w-5 h-5" aria-hidden="true" />,
    points: [
      "Full repository transfer to your GitHub organization",
      "Fixed-price blueprint locked before development starts",
      "30–60 days complimentary post-launch engineering warranty",
    ],
    href: "/process",
    cta: "See 7-Day Process",
  },
];

export function StickyStoryDeck() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let rafId = 0;

    const updateCards = () => {
      const cards = cardRefs.current;

      for (let i = 0; i < cards.length; i++) {
        const current = cards[i];
        if (!current) continue;

        const next = cards[i + 1];
        if (!next) {
          current.style.transform = "scale(1) translate3d(0, 0, 0)";
          continue;
        }

        const currentRect = current.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();

        // As the next card rises up toward the current sticky card,
        // smoothly scale down the buried card (reversible on scroll up!)
        const overlapStart = currentRect.bottom;
        const overlapEnd = currentRect.top + 28;
        const span = Math.max(120, overlapStart - overlapEnd);
        const progress = Math.min(1, Math.max(0, (overlapStart - nextRect.top) / span));

        // Clamp progress so cards stay crisp and never fade out (opacity stays 1)
        const scale = 1 - progress * 0.055;
        const lift = -progress * 10;
        current.style.transform = `scale(${scale.toFixed(4)}) translate3d(0, ${lift.toFixed(2)}px, 0)`;
      }

      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateCards);
      }
    };

    updateCards();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cardRefs.current.forEach((c) => {
        if (c) c.style.transform = "";
      });
    };
  }, []);

  return (
    <section id="story" className="py-10 sm:py-14">
      <div className="lg-container">
        <SectionHeader
          eyebrow="01 · The ForbTech Architecture"
          accentColor="#5e5ce6"
          title="Four engineering layers. Built to stack."
          subhead="Scroll down to watch each layer lock into place — and scroll back up to reverse."
        />

        {/* Sticky Layer-by-Layer Stack */}
        <div className="relative space-y-6 sm:space-y-8 pb-6">
          {stackCards.map((card, index) => {
            const stickyTop = 74 + index * 14;
            return (
              <div
                key={card.num}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                style={{
                  top: `${stickyTop}px`,
                  zIndex: 10 + index,
                }}
                className="sticky will-change-transform origin-top"
              >
                {/* Opaque frosted gradient so underlying text NEVER bleeds through */}
                <div className="glass-card-opaque p-6 sm:p-8 lg:p-10">
                  <div className="bento-grid-main items-center gap-6">
                    {/* Left Story Content */}
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className="w-9 h-9 rounded-[12px] inline-flex items-center justify-center shrink-0 border border-white"
                          style={{ backgroundColor: card.soft, color: card.accent }}
                        >
                          {card.icon}
                        </span>
                        <span
                          className="text-[0.74rem] font-extrabold uppercase tracking-[0.06em]"
                          style={{ color: card.accent }}
                        >
                          Layer {card.num} &bull; {card.eyebrow}
                        </span>
                      </div>

                      <h3 className="text-[clamp(1.45rem,2.7vw,2.15rem)] font-extrabold text-[#0d1220] tracking-[-0.036em] leading-[1.08]">
                        {card.title}
                      </h3>

                      <p className="prose-justify text-[0.92rem] text-[#374157] leading-[1.6]">
                        {card.desc}
                      </p>

                      <div className="glass-well p-4 space-y-2">
                        {card.points.map((pt) => (
                          <div
                            key={pt}
                            className="flex items-start gap-2.5 text-[0.83rem] font-semibold text-[#0d1220]"
                          >
                            <Check
                              className="w-4 h-4 shrink-0 mt-0.5"
                              style={{ color: card.accent }}
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right Metric Podium + CTA */}
                    <div className="glass-well p-6 sm:p-7 flex flex-col justify-between gap-6 h-full">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[0.7rem] font-extrabold uppercase tracking-[0.06em] text-[#606d85]">
                          Benchmark
                        </span>
                        <span className="text-[0.74rem] font-bold text-[#606d85] tabular-nums">
                          {card.num} / 0{stackCards.length}
                        </span>
                      </div>

                      <div>
                        <div
                          className="text-[clamp(2.8rem,5vw,4.1rem)] font-extrabold tracking-[-0.05em] leading-none tabular-nums"
                          style={{ color: card.accent }}
                        >
                          <AnimatedNumber
                            value={card.metricValue}
                            prefix={card.metricPrefix || ""}
                            suffix={card.metricSuffix}
                          />
                        </div>
                        <p className="text-[0.92rem] font-bold text-[#0d1220] mt-2">
                          {card.metricLabel}
                        </p>
                      </div>

                      <Link
                        href={card.href}
                        className="lg-tap group inline-flex items-center justify-center gap-1.5 px-5 min-h-[44px] rounded-full glass-pill-dark text-white text-[0.82rem] font-semibold w-full sm:w-auto"
                      >
                        <span>{card.cta}</span>
                        <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
