import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms of Service | Transparent Client Agreement",
  description:
    "ForbTech terms of service. Milestone payments, 100% code and domain ownership guarantee, and delivery standards.",
};

export default function TermsPage() {
  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container max-w-4xl">
        <Breadcrumb items={[{ label: "Terms of Service" }]} className="mb-6" />

        <div className="glass-tray">
          <div className="glass-card-strong p-6 sm:p-10 space-y-8">
            <div className="pb-6 border-b border-[#0d1220]/10">
              <span className="lg-kicker mb-2">Transparent Engagement</span>
              <h1 className="text-[clamp(1.9rem,3.6vw,2.8rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.08]">
                Terms of Service
              </h1>
              <p className="mt-2 text-[0.78rem] font-semibold text-[#606d85]">
                Governing Jurisdiction: Gujarat, India.
              </p>
            </div>

            <div className="prose-readable space-y-7 text-[0.92rem] text-[#374157] leading-[1.66]">
              <section>
                <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] mb-2">1. Agreement &amp; Scope</h2>
                <p className="prose-justify">
                  These Terms govern software, website, mobile app, SEO, and IT infrastructure engagements delivered by <strong>ForbTech Solutions</strong>. Every build begins with a written scope blueprint locking fixed pricing and deliverables.
                </p>
              </section>

              <section>
                <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] mb-2">2. Milestone Payment Terms</h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong>50% Advance Deposit:</strong> Due upon scope blueprint sign-off before development commences.</li>
                  <li><strong>50% Final Balance:</strong> Due upon client approval of the tested staging preview prior to live domain launch.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] mb-2">3. 100% Client Ownership Guarantee</h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong>Domains &amp; Hosting:</strong> Registered directly under your own name and credentials.</li>
                  <li><strong>Source Code:</strong> Full repository access transferred to your GitHub account on final settlement.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] mb-2">4. Post-Launch Warranty</h2>
                <p className="prose-justify">
                  Every build includes 30 to 60 days of complimentary bug fixes and minor copy adjustments. New pages or custom integrations outside the signed scope are quoted transparently as separate milestones.
                </p>
              </section>

              <section>
                <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] mb-2">5. Governing Law</h2>
                <p className="prose-justify">
                  Governed by the laws of India with jurisdiction in the competent courts of Ahmedabad / Gandhinagar, Gujarat.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
