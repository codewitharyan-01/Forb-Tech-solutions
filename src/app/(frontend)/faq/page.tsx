import React from "react";
import type { Metadata } from "next";
import { faqsData } from "@/content/faqs";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Pricing, Timelines & Ownership",
  description:
    "Honest answers to common questions about website pricing, Google Business Profile ranking, code ownership, and timelines.",
};

export default function FAQPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqsData.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <div className="py-8 sm:py-12 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="lg-container">
        <Breadcrumb items={[{ label: "FAQ" }]} className="mb-6" />

        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="lg-kicker mb-2">Transparent Policies &bull; Plain Language</span>
          <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06]">
            Frequently Asked Questions
          </h1>
          <p className="mt-3.5 prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] prose-readable">
            Clear answers on pricing, full code ownership, 4G mobile speed, and 7-day launch milestones before we begin.
          </p>
        </div>

        <div className="mb-10">
          <Accordion
            items={faqsData.map((f) => ({
              id: f.id,
              question: f.question,
              answer: f.answer,
            }))}
            allowMultiple={true}
          />
        </div>

        <div className="glass-tray">
          <div className="glass-card-opaque p-7 sm:p-10 text-center">
            <span className="lg-kicker mb-2">Direct Founder Support</span>
            <h2 className="text-[1.5rem] sm:text-[1.85rem] font-extrabold text-[#0d1220] tracking-[-0.034em] mb-2.5">
              Have a question not listed here?
            </h2>
            <p className="text-[0.88rem] text-[#374157] max-w-lg mx-auto mb-6 leading-[1.58]">
              Message founder Aryan directly on WhatsApp for honest technical guidance tailored to your business requirements.
            </p>
            <WhatsAppCTA
              size="lg"
              variant="accent"
              label="Ask Aryan on WhatsApp"
              message="Hi Aryan, I have a specific question about building a solution for my business."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
