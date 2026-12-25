import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/content/siteConfig";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { Phone, Mail, MapPin, Clock, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Free Quote Request | ForbTech Solutions",
  description:
    "Contact founder Aryan at ForbTech Solutions for fixed-price software, web, mobile app, AI automation, or Google Business Profile engineering.",
};

export default function ContactPage() {
  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb items={[{ label: "Contact" }]} className="mb-6" />

        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="lg-kicker mb-2">Direct Founder Contact</span>
          <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06]">
            Start a project or request a technical blueprint.
          </h1>
          <p className="mt-3.5 prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] prose-readable">
            Communicate directly with founder &amp; lead architect Aryan. Zero sales pressure, transparent scope, and a clear fixed proposal within 24 hours.
          </p>
        </div>

        <div className="glass-tray">
          <div className="bento-grid-main items-start">
            <div className="space-y-4">
              <div className="glass-card-strong p-6 sm:p-7 space-y-5">
                <h2 className="text-[1.2rem] font-extrabold text-[#0d1220] tracking-[-0.03em] border-b border-[#0d1220]/8 pb-3.5">
                  Direct Channels
                </h2>

                <div className="space-y-4 text-[0.86rem]">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full glass-subwidget flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#0071e3]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0d1220] text-[0.84rem]">WhatsApp &amp; Phone</h3>
                      <p className="text-[0.76rem] text-[#606d85]">{siteConfig.openingHours}</p>
                      <a
                        href={`tel:${siteConfig.phone}`}
                        className="text-[0.82rem] font-bold text-[#0071e3] hover:underline block mt-0.5 tabular-nums"
                      >
                        {siteConfig.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full glass-subwidget flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#5e5ce6]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0d1220] text-[0.84rem]">Email</h3>
                      <p className="text-[0.76rem] text-[#606d85]">For RFQs &amp; technical documents</p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-[0.82rem] font-bold text-[#5e5ce6] hover:underline block mt-0.5"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full glass-subwidget flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#0fa37c]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0d1220] text-[0.84rem]">Base &amp; Coverage</h3>
                      <p className="text-[0.8rem] text-[#374157]">{siteConfig.addressLocality}, Gujarat</p>
                      <p className="text-[0.74rem] text-[#606d85] mt-0.5">{siteConfig.serviceArea}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full glass-subwidget flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-[#d97706]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0d1220] text-[0.84rem]">Response SLA</h3>
                      <p className="text-[0.78rem] text-[#374157]">Within 24 hours with fixed scope</p>
                    </div>
                  </div>
                </div>

                <WhatsAppCTA size="md" variant="primary" label="Message on WhatsApp" className="w-full" />
              </div>

              <div className="glass-well p-5 space-y-2.5 text-[0.8rem] text-[#374157]">
                <span className="font-bold text-[#0d1220] block">What happens next</span>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0fa37c] shrink-0" />
                  <span>We review your scope and target market.</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0071e3] shrink-0" />
                  <span>Receive an itemized blueprint &amp; fixed quote in 24h.</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#5e5ce6] shrink-0" />
                  <span>Zero sales pressure. 100% client IP ownership.</span>
                </div>
              </div>
            </div>

            <QuoteForm />
          </div>
        </div>
      </div>
    </div>
  );
}
