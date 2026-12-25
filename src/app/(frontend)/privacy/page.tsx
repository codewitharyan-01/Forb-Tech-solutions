import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/content/siteConfig";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Privacy Policy (DPDP Act 2023 Compliant)",
  description:
    "ForbTech privacy policy detailing what data is collected, why, retention limits, and data deletion requests under the Indian DPDP Act 2023.",
};

export default function PrivacyPage() {
  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container max-w-4xl">
        <Breadcrumb items={[{ label: "Privacy Policy" }]} className="mb-6" />

        <div className="glass-tray">
          <div className="glass-card-strong p-6 sm:p-10 space-y-8">
            <div className="pb-6 border-b border-[#0d1220]/10">
              <span className="lg-kicker mb-2">DPDP Act 2023 Compliant</span>
              <h1 className="text-[clamp(1.9rem,3.6vw,2.8rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.08]">
                Privacy Policy
              </h1>
              <p className="mt-2 text-[0.78rem] font-semibold text-[#606d85]">
                Governed by the laws of Gujarat, India.
              </p>
            </div>

            <div className="prose-readable space-y-7 text-[0.92rem] text-[#374157] leading-[1.66]">
              <section>
                <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] mb-2">
                  1. Overview &amp; Data Fiduciary
                </h2>
                <p className="prose-justify">
                  This Privacy Policy explains how <strong>ForbTech Solutions</strong> (operated by founder Aryan, Gujarat, India) collects, processes, and protects your personal data under the <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> of India.
                </p>
              </section>

              <section>
                <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] mb-2">
                  2. Data We Collect
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong>Contact Information:</strong> Name, phone/WhatsApp number, and email submitted via quote forms or direct chats.</li>
                  <li><strong>Business Information:</strong> Business category, city, and project scope requirements.</li>
                  <li><strong>Technical Logs:</strong> Minimal rate-limiting IP metadata solely to prevent form spam.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] mb-2">
                  3. Purpose &amp; Zero-Sale Guarantee
                </h2>
                <p className="prose-justify">
                  Data is used strictly to prepare written project blueprints, respond to technical inquiries, and manage active builds. We never sell, rent, or distribute your contact information to third parties.
                </p>
              </section>

              <section>
                <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] mb-2">
                  4. Data Retention &amp; Your Rights
                </h2>
                <p className="prose-justify">
                  Under the DPDP Act 2023, you may request a summary, correction, or permanent deletion of your contact records at any time.
                </p>
              </section>

              <section className="glass-well p-5 text-[0.84rem] space-y-1">
                <p className="font-bold text-[#0d1220]">Grievance Officer: Aryan (Founder, ForbTech Solutions)</p>
                <p>Email: {siteConfig.email}</p>
                <p>Phone / WhatsApp: {siteConfig.phoneDisplay}</p>
                <p>Location: {siteConfig.addressLocality}, Gujarat, India</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
