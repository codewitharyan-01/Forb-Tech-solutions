import React from "react";
import type { Metadata } from "next";
import { testimonialsData } from "@/content/testimonials";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";

export const metadata: Metadata = {
  title: "Client Reviews & Verified Testimonials | ForbTech",
  description:
    "Read real reviews from business owners who partnered with ForbTech across clinics, gyms, restaurants, and retail e-commerce.",
};

export default function TestimonialsPage() {
  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb items={[{ label: "Testimonials" }]} className="mb-6" />

        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="lg-kicker mb-2" style={{ color: "#d97706" }}>
            Verified Client Outcomes
          </span>
          <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06]">
            Real feedback from business founders.
          </h1>
          <p className="mt-3.5 prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] prose-readable">
            Zero fabricated testimonials. Every review below corresponds to a verified live build or Google listing you can inspect directly.
          </p>
        </div>

        <div className="glass-tray mb-10">
          <div className="bento-grid-3">
            {testimonialsData.map((item) => (
              <TestimonialCard key={item.id} testimonial={item} />
            ))}
          </div>
        </div>

        <div className="glass-tray">
          <div className="glass-card-opaque p-7 sm:p-10 text-center">
            <span className="lg-kicker mb-2">Direct References</span>
            <h2 className="text-[1.5rem] sm:text-[1.85rem] font-extrabold text-[#0d1220] tracking-[-0.034em] mb-2.5">
              Want to inspect results in your exact sector?
            </h2>
            <p className="text-[0.88rem] text-[#374157] max-w-lg mx-auto mb-6 leading-[1.58]">
              Connect directly with Aryan to walk through real performance benchmarks and case studies tailored to your industry.
            </p>
            <WhatsAppCTA
              size="lg"
              variant="accent"
              label="Chat with Aryan on WhatsApp"
              message="Hi Aryan, I read your client testimonials and want to see how ForbTech can help my business."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
