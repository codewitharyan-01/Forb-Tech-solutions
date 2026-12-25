import React from "react";
import type { Metadata } from "next";
import { servicesData } from "@/content/services";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Digital Services for Local Businesses in Gujarat",
  description:
    "Fast website development, Google Maps SEO ranking, WhatsApp catalogs, and custom apps. Transparent fixed pricing, 7-day turnaround, and 100% code ownership.",
};

export default function ServicesHubPage() {
  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb items={[{ label: "Services" }]} className="mb-6" />

        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="lg-kicker mb-2">Direct Engineering &bull; Fixed Scope</span>
          <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06]">
            Digital solutions engineered for real local impact.
          </h1>
          <p className="mt-3.5 prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] prose-readable">
            Fast mobile performance on 4G, verified Google local search placement, and direct WhatsApp customer conversion. Built with zero lock-in contracts.
          </p>
        </div>

        <div className="glass-tray mb-8">
          <div className="bento-grid-3">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>

        <div className="glass-tray">
          <div className="glass-card-opaque p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="lg-kicker" style={{ color: "#0fa37c" }}>
                Our Guarantee
              </span>
              <h2 className="text-[1.45rem] sm:text-[1.75rem] font-extrabold text-[#0d1220] tracking-[-0.032em]">
                100% Client Ownership &amp; Zero Lock-In.
              </h2>
              <p className="prose-justify text-[0.88rem] text-[#374157] leading-[1.6]">
                Unlike agencies that charge monthly fees to hold your website hostage, every domain, repository, and cloud deployment we build belongs entirely to you from day one.
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-[0.82rem] font-semibold text-[#0d1220]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0fa37c] shrink-0" />
                  Accounts registered in your name
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0071e3] shrink-0" />
                  Full GitHub source code transfer
                </span>
              </div>
            </div>

            <WhatsAppCTA
              size="lg"
              variant="accent"
              label="Discuss Your Requirements"
              message="Hi Aryan, I'm reviewing your services and would like advice on what fits my business."
              className="shrink-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
