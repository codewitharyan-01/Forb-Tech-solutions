import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { CheckCircle2, MessageSquare, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Quote Request Received | Thank You",
  description: "We have received your project details and will send your quote within 24 hours.",
};

export default function ThankYouPage() {
  return (
    <div className="py-12 sm:py-20 relative">
      <div className="lg-container max-w-2xl">
        <div className="glass-tray">
          <div className="glass-card-strong p-7 sm:p-10 text-center space-y-6">
            <div className="w-14 h-14 rounded-full bg-[#0fa37c]/12 text-[#0fa37c] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div>
              <h1 className="text-[2rem] sm:text-[2.6rem] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.08] mb-3">
                Quote request received.
              </h1>
              <p className="text-[0.94rem] text-[#374157] leading-[1.6]">
                Thank you for reaching out to ForbTech Solutions. Principal architect Aryan will evaluate your requirements and send an itemized blueprint within 24 hours.
              </p>
            </div>

            <div className="glass-well p-5 text-left space-y-4">
              <span className="lg-kicker block">What Happens Next</span>
              <div className="flex items-start gap-3 text-[0.84rem] text-[#374157]">
                <Clock className="w-4 h-4 text-[#0071e3] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0d1220] block">1. Architecture &amp; Scope Review</span>
                  <span>We review your industry, location search volume, and technical goals.</span>
                </div>
              </div>
              <div className="flex items-start gap-3 text-[0.84rem] text-[#374157]">
                <MessageSquare className="w-4 h-4 text-[#0fa37c] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0d1220] block">2. Direct Founder Proposal</span>
                  <span>You receive a fixed-price blueprint and launch date directly on WhatsApp.</span>
                </div>
              </div>
            </div>

            <div className="pt-2 space-y-4">
              <WhatsAppCTA
                size="lg"
                variant="accent"
                label="Chat Immediately on WhatsApp"
                message="Hi Aryan, I just submitted the quote form on ForbTech and wanted to connect right away."
                className="w-full sm:w-auto"
              />
              <div>
                <Link
                  href="/"
                  className="lg-tap group inline-flex items-center gap-1.5 text-[0.82rem] font-bold text-[#0071e3]"
                >
                  <span>Return to Homepage</span>
                  <ArrowRight className="w-3.5 h-3.5 lg-arrow" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
