import React from "react";
import { PricingPackage } from "@/content/pricing";
import { Check, X } from "lucide-react";
import { WhatsAppCTA } from "./WhatsAppCTA";
import { Button } from "./Button";

interface PricingCardProps {
  pkg: PricingPackage;
}

export function PricingCard({ pkg }: PricingCardProps) {
  const isHighlight = pkg.highlight;

  return (
    <div
      className={`relative flex flex-col justify-between p-6 sm:p-7 h-full ${
        isHighlight
          ? "glass-card-opaque border-[#0071e3]/40"
          : "glass-card-strong"
      }`}
    >
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-2 mb-4">
          <div className="min-w-0">
            <h3 className="text-[1.28rem] font-extrabold text-[#0d1220] tracking-[-0.03em]">
              {pkg.name}
            </h3>
            <p className="text-[0.78rem] text-[#606d85] mt-1 leading-[1.45]">
              {pkg.tagline}
            </p>
          </div>
          {isHighlight && (
            <span className="shrink-0 text-[0.68rem] font-bold px-2.5 py-1 rounded-full glass-pill-accent text-white whitespace-nowrap">
              Popular
            </span>
          )}
        </div>

        <div className="glass-well p-4 mb-5">
          <span className="lg-kicker text-[#606d85] block">Starts at</span>
          <div className="text-[2rem] sm:text-[2.3rem] font-extrabold tracking-[-0.04em] text-[#0d1220] leading-[1.08] mt-1 tabular-nums">
            {pkg.startingPrice}
          </div>
          <p className="text-[0.74rem] font-semibold text-[#374157] mt-1.5 tabular-nums">
            Delivery: <span className="text-[#0071e3]">{pkg.deliveryTime}</span>
          </p>
        </div>

        <p className="prose-justify text-[0.78rem] text-[#374157] mb-5 leading-[1.52]">
          <span className="font-bold text-[#0d1220]">Best for:</span> {pkg.recommendedFor}
        </p>

        <div className="mb-5">
          <span className="lg-kicker text-[#0fa37c] block mb-2.5">Included</span>
          <ul className="space-y-2 text-[0.8rem] text-[#0d1220]">
            {pkg.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-[#0fa37c] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {pkg.whatIsNotIncluded.length > 0 && (
          <div className="mb-5 pt-4 border-t border-[#0d1220]/8">
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.05em] text-[#606d85] block mb-2">
              Not included
            </span>
            <ul className="space-y-1.5 text-[0.76rem] text-[#606d85]">
              {pkg.whatIsNotIncluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <X className="w-3 h-3 shrink-0 mt-0.5 opacity-70" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-[#0d1220]/8 flex flex-col gap-2">
        <WhatsAppCTA
          message={`Hi Aryan, I'm interested in the ${pkg.name} (${pkg.startingPrice}) for my business.`}
          label={`Choose ${pkg.name}`}
          variant={isHighlight ? "accent" : "primary"}
          size="md"
          className="w-full"
        />
        <Button
          href={`/contact?package=${pkg.id}`}
          variant="secondary"
          size="sm"
          className="w-full"
        >
          Request Written Quote
        </Button>
      </div>
    </div>
  );
}
