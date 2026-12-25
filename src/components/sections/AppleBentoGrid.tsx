import React from "react";
import Link from "next/link";
import { Zap, MapPin, MessageSquare, Key, CheckCircle2, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";

export function AppleBentoGrid() {
  return (
    <section className="py-10 sm:py-14">
      <div className="lg-container">
        <SectionHeader
          eyebrow="01 · Core Architecture"
          title="Engineered to outperform. In every dimension."
          subhead="Every website and digital funnel is purpose-built to solve the specific bottlenecks small businesses face across Gujarat."
          rightSlot={
            <Link
              href="/process"
              className="lg-tap group inline-flex items-center gap-1.5 glass-pill-white px-4 min-h-[40px] text-[0.8rem] font-semibold text-[#0d1220]"
            >
              <span>7-day process</span>
              <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
            </Link>
          }
        />

        {/* Outer Recessed Tray with Asymmetric Bento Rows */}
        <div className="glass-tray space-y-3.5">
          {/* Row 1: 1.14fr / 0.96fr */}
          <div className="bento-grid-main">
            {/* Speed Architecture Card */}
            <div className="glass-card-strong p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="lg-kicker">Speed Architecture</span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0fa37c]/11 text-[#0b7a5d] border border-[#0fa37c]/20 text-[0.72rem] font-bold tabular-nums">
                    <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sub-2.0s on 4G</span>
                  </span>
                </div>

                <h3 className="text-[1.4rem] sm:text-[1.6rem] font-extrabold text-[#0d1220] tracking-[-0.034em] leading-[1.12] mb-2.5">
                  Lighthouse 99/100 performance on budget Android devices.
                </h3>
                <p className="prose-justify text-[0.88rem] text-[#374157] leading-[1.6]">
                  Over 78% of local customers browse on mobile data. We eliminate bloated plugins and heavy JavaScript bundles so every landing page paints immediately on real Indian 4G networks.
                </p>
              </div>

              <div className="glass-well p-4">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="px-2">
                    <div className="text-[1.45rem] sm:text-[1.7rem] font-extrabold text-[#0fa37c] leading-none tabular-nums">
                      <AnimatedNumber value={0.6} decimals={1} suffix="s" />
                    </div>
                    <div className="text-[0.68rem] font-bold text-[#606d85] uppercase tracking-[0.04em] mt-1.5">
                      FCP
                    </div>
                  </div>
                  <div className="px-2 border-x border-[#0d1220]/8">
                    <div className="text-[1.45rem] sm:text-[1.7rem] font-extrabold text-[#0071e3] leading-none tabular-nums">
                      <AnimatedNumber value={1.1} decimals={1} suffix="s" />
                    </div>
                    <div className="text-[0.68rem] font-bold text-[#606d85] uppercase tracking-[0.04em] mt-1.5">
                      LCP
                    </div>
                  </div>
                  <div className="px-2">
                    <div className="text-[1.45rem] sm:text-[1.7rem] font-extrabold text-[#5e5ce6] leading-none tabular-nums">
                      <AnimatedNumber value={0.0} decimals={2} />
                    </div>
                    <div className="text-[0.68rem] font-bold text-[#606d85] uppercase tracking-[0.04em] mt-1.5">
                      CLS
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Dominance Card */}
            <div className="glass-card-strong p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <div className="w-11 h-11 rounded-[16px] glass-subwidget flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5 text-[#5e5ce6]" aria-hidden="true" />
                </div>
                <span className="lg-kicker mb-2" style={{ color: "#5e5ce6" }}>
                  Local Discovery
                </span>
                <h3 className="text-[1.32rem] sm:text-[1.45rem] font-extrabold text-[#0d1220] tracking-[-0.032em] leading-[1.14] mb-2">
                  Google Maps #1 search placement.
                </h3>
                <p className="prose-justify text-[0.86rem] text-[#374157] leading-[1.58]">
                  Rank in the local top 3-pack for high-intent searches without paying daily Google Ads click fees. Structured schema and verified pin authority come built in.
                </p>
              </div>

              <div className="glass-subwidget p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[0.78rem]">
                  <span className="font-bold text-[#0d1220]">Ahmedabad &bull; Nikol Pin</span>
                  <span className="text-[#0fa37c] font-bold tabular-nums">Rank #1</span>
                </div>
                <div className="text-[0.74rem] font-medium text-[#606d85] truncate">
                  &ldquo;Dentist Nikol&rdquo; &bull; &ldquo;Gym Vastrapur&rdquo;
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: 0.92fr / 1.28fr */}
          <div className="bento-grid-reverse">
            {/* WhatsApp 1-Tap Commerce */}
            <div className="glass-card-strong p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <div className="w-11 h-11 rounded-[16px] glass-subwidget flex items-center justify-center mb-4">
                  <MessageSquare className="w-5 h-5 text-[#0fa37c]" aria-hidden="true" />
                </div>
                <span className="lg-kicker mb-2" style={{ color: "#0fa37c" }}>
                  Conversion Funnel
                </span>
                <h3 className="text-[1.32rem] sm:text-[1.45rem] font-extrabold text-[#0d1220] tracking-[-0.032em] leading-[1.14] mb-2">
                  1-tap WhatsApp conversion.
                </h3>
                <p className="prose-justify text-[0.86rem] text-[#374157] leading-[1.58]">
                  Local buyers skip long contact forms. One tap opens WhatsApp with a pre-filled inquiry or order summary sent directly to your phone.
                </p>
              </div>

              <div className="rounded-[18px] p-4 bg-[#0fa37c]/10 border border-[#0fa37c]/20 text-[0.78rem]">
                <span className="lg-kicker block mb-1" style={{ color: "#0b7a5d" }}>
                  Incoming Lead
                </span>
                <p className="text-[#0d1220] font-semibold leading-[1.48]">
                  &ldquo;Hi, I found you on Google. Can I schedule a consultation today?&rdquo;
                </p>
              </div>
            </div>

            {/* 100% Code Ownership */}
            <div className="glass-card-strong p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-[16px] glass-subwidget flex items-center justify-center">
                    <Key className="w-5 h-5 text-[#d97706]" aria-hidden="true" />
                  </div>
                  <span className="lg-kicker" style={{ color: "#d97706" }}>
                    Absolute Independence
                  </span>
                </div>

                <h3 className="text-[1.4rem] sm:text-[1.6rem] font-extrabold text-[#0d1220] tracking-[-0.034em] leading-[1.12] mb-2.5">
                  100% client code ownership. Zero hostage fees.
                </h3>
                <p className="prose-justify text-[0.88rem] text-[#374157] leading-[1.6]">
                  Many agencies lock domains and code behind monthly retainers. With ForbTech, every Git repository, DNS record, and cloud deployment is registered under your own name on launch day.
                </p>
              </div>

              <div className="glass-well p-4 flex flex-wrap items-center justify-between gap-3 text-[0.76rem] font-mono">
                <div className="flex items-center gap-2 text-[#0d1220] min-w-0 truncate">
                  <span className="text-[#0fa37c] font-bold shrink-0">$</span>
                  <span className="truncate">git remote transfer client-org/production</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[#0b7a5d] font-bold font-sans shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Transferred</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
