import React from "react";
import type { Metadata } from "next";
import { pricingPackages, pricingAddons, paymentTerms } from "@/content/pricing";
import { faqsData } from "@/content/faqs";
import { PricingCard } from "@/components/ui/PricingCard";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { Accordion } from "@/components/ui/Accordion";
import { CostEstimator } from "@/components/ui/CostEstimator";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Predictable, Fixed Pricing for Gujarat Businesses",
  description:
    "Transparent pricing for websites, Google Maps SEO, and digital shops in Gujarat. Starter from ₹7,999. No recurring monthly lock-ins, 100% code ownership.",
};

export default function PricingPage() {
  const pricingFaqs = faqsData.filter((f) => f.category === "pricing" || f.category === "ownership");

  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb items={[{ label: "Pricing" }]} className="mb-6" />

        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="lg-kicker mb-2">Predictable Investment &bull; 100% Ownership</span>
          <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06]">
            Fixed pricing for growing businesses.
          </h1>
          <p className="mt-3.5 prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] prose-readable">
            No monthly maintenance retainers, no surprise invoices, and no holding your domain name hostage. Every deliverable is defined and fixed upfront.
          </p>
        </div>

        <div className="glass-tray mb-12">
          <div className="bento-grid-3 items-stretch">
            {pricingPackages.map((pkg) => (
              <div key={pkg.id} id={pkg.id} className="min-w-0">
                <PricingCard pkg={pkg} />
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <SectionHeader
            eyebrow="Interactive"
            title="Configure your estimate."
            subhead="Select your requirements and calculate an immediate ballpark range."
          />
          <CostEstimator />
        </div>

        <div className="mb-12">
          <SectionHeader
            eyebrow="Optional Upgrades"
            accentColor="#5e5ce6"
            title="Infrastructure and service add-ons."
            subhead="Select only what your business requires. Zero bundling pressure."
          />

          <div className="glass-tray">
            <div className="bento-grid-3">
              {pricingAddons.map((addon, idx) => (
                <div
                  key={idx}
                  className="glass-card-strong p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <h3 className="text-[1.08rem] font-extrabold text-[#0d1220] tracking-[-0.025em]">
                      {addon.title}
                    </h3>
                    <p className="text-[1.65rem] font-extrabold text-[#0071e3] tracking-[-0.04em] my-2 tabular-nums">
                      {addon.price}
                    </p>
                    <p className="prose-justify text-[0.82rem] text-[#374157] leading-[1.56]">
                      {addon.description}
                    </p>
                  </div>
                  <WhatsAppCTA
                    size="sm"
                    variant="pill"
                    label={`Add ${addon.title}`}
                    message={`Hi Aryan, I want to add ${addon.title} (${addon.price}) to my website package.`}
                    className="w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-12">
          <SectionHeader
            eyebrow="Integrity"
            accentColor="#0fa37c"
            title="Our payment and ownership standards."
          />

          <div className="glass-tray">
            <div className="bento-grid-3">
              {paymentTerms.map((term, idx) => (
                <div key={idx} className="glass-card-strong p-6">
                  <span className="lg-kicker text-[#0fa37c] block mb-2 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="text-[1.06rem] font-extrabold text-[#0d1220] tracking-[-0.025em] mb-1.5">
                    {term.title}
                  </h3>
                  <p className="prose-justify text-[0.82rem] text-[#374157] leading-[1.56]">
                    {term.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-12">
          <SectionHeader
            eyebrow="Questions"
            title="Pricing and billing inquiries."
          />
          <Accordion
            items={pricingFaqs.map((f) => ({
              id: f.id,
              question: f.question,
              answer: f.answer,
            }))}
          />
        </div>

        <div className="glass-tray">
          <div className="glass-card-opaque p-7 sm:p-10 text-center">
            <h2 className="text-[1.5rem] sm:text-[1.9rem] font-extrabold text-[#0d1220] tracking-[-0.034em] mb-2.5">
              Still deciding which tier matches your business?
            </h2>
            <p className="text-[0.88rem] text-[#374157] max-w-lg mx-auto mb-6 leading-[1.56]">
              Message founder Aryan directly on WhatsApp. We will recommend the exact scope needed with zero pressure.
            </p>
            <WhatsAppCTA
              size="lg"
              variant="accent"
              label="Chat with Aryan on WhatsApp"
              message="Hi Aryan, I reviewed the pricing packages and want your advice on what fits my business."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
