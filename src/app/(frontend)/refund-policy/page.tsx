import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/content/siteConfig";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | ForbTech",
  description:
    "Milestone-based refund and cancellation terms for software, web development, and IT services with ForbTech Solutions.",
};

export default function RefundPolicyPage() {
  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container max-w-4xl">
        <Breadcrumb items={[{ label: "Refund Policy" }]} className="mb-6" />

        <div className="glass-tray">
          <div className="glass-card-strong p-6 sm:p-10 space-y-8">
            <div className="pb-6 border-b border-[#0d1220]/10">
              <span className="lg-kicker mb-2">Fair &amp; Transparent</span>
              <h1 className="text-[clamp(1.9rem,3.6vw,2.8rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.08]">
                Refund &amp; Cancellation Policy
              </h1>
              <p className="mt-2 text-[0.78rem] font-semibold text-[#606d85]">
                Clear milestone-based guidelines.
              </p>
            </div>

            <div className="prose-readable space-y-7 text-[0.92rem] text-[#374157] leading-[1.66]">
              <section>
                <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] mb-2">1. Before Development Starts</h2>
                <p className="prose-justify">
                  Cancellations requested within 24 hours of advance payment and prior to design/code commencement receive a 100% refund minus any non-refundable third-party domain or cloud fees already registered in your name.
                </p>
              </section>

              <section>
                <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] mb-2">2. Mid-Project Cancellation</h2>
                <p className="prose-justify">
                  If halted after custom engineering begins, the 50% advance covers design and development work completed, zero final balance is due, and all draft components built up to that point are handed over.
                </p>
              </section>

              <section>
                <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] mb-2">3. Completed Handover</h2>
                <p className="prose-justify">
                  Once staging preview is approved, live domain deployment completes, and source code ownership is transferred, services are fully delivered and non-refundable.
                </p>
              </section>

              <section className="glass-well p-5 text-[0.84rem]">
                Approved refunds are processed within 5 to 7 business days via original bank NEFT or UPI. Contact{" "}
                <a href={`mailto:${siteConfig.email}`} className="font-bold text-[#0071e3] inline-link">
                  {siteConfig.email}
                </a>.
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
