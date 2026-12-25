"use client";

import React, { useState } from "react";
import { WhatsAppCTA } from "./WhatsAppCTA";
import { Check } from "lucide-react";

const businessTypes = [
  "Clinic / Doctor",
  "Restaurant / Cafe",
  "Gym / Fitness",
  "Retail Shop",
  "Manufacturer / B2B",
  "Other Service",
];

const scopes = [
  {
    id: "starter",
    title: "Starter Shopfront",
    desc: "Fast 1-page site for Google discovery & direct calls.",
  },
  {
    id: "growth",
    title: "Growth Multi-Page",
    desc: "Service funnels, gallery & local Maps SEO ranking.",
  },
  {
    id: "custom",
    title: "Custom App / Portal",
    desc: "WhatsApp catalog store, portal or web application.",
  },
];

export function CostEstimator() {
  const [businessType, setBusinessType] = useState(businessTypes[0]);
  const [scope, setScope] = useState("starter");
  const [needGbp, setNeedGbp] = useState(true);
  const [needEmail, setNeedEmail] = useState(false);

  let minPrice = 7999;
  let maxPrice = 12000;
  let recommendedTier = "Starter Shopfront";

  if (scope === "growth") {
    minPrice = 17999;
    maxPrice = 24000;
    recommendedTier = "Growth Business Website";
  } else if (scope === "custom") {
    minPrice = 34999;
    maxPrice = 55000;
    recommendedTier = "Custom Web Application";
  }

  if (needGbp && scope === "starter") {
    minPrice += 3000;
    maxPrice += 4999;
  }
  if (needEmail) {
    minPrice += 2000;
    maxPrice += 2499;
  }

  const prefilledText = `Hi Aryan, I used the ForbTech price estimator for my ${businessType}. Looking for a ${recommendedTier} with ${needGbp ? "Google Maps setup" : "no extra Maps"} and ${needEmail ? "business email" : "no email"}. Estimated range was ₹${minPrice.toLocaleString("en-IN")} - ₹${maxPrice.toLocaleString("en-IN")}. Can we discuss a fixed quote?`;

  return (
    <div className="glass-tray text-left">
      <div className="bento-grid-main">
        {/* LEFT: Configurator Capsule */}
        <div className="glass-card-strong p-5 sm:p-7 space-y-6">
          <div>
            <span className="lg-kicker mb-2">1. Business type</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {businessTypes.map((type) => {
                const active = businessType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setBusinessType(type)}
                    className={`lg-tap px-3 min-h-[42px] rounded-full text-[0.76rem] font-semibold cursor-pointer text-center ${
                      active
                        ? "glass-pill-dark text-white"
                        : "glass-pill-white text-[#374157]"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="lg-kicker mb-2" style={{ color: "#5e5ce6" }}>
              2. Primary digital scope
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {scopes.map((item) => {
                const active = scope === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setScope(item.id)}
                    className={`lg-tap p-4 text-left rounded-[20px] border cursor-pointer transition-colors ${
                      active
                        ? "glass-card-opaque border-[#0071e3]/50"
                        : "bg-white/45 border-white/80 hover:bg-white/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-[0.84rem] text-[#0d1220]">
                        {item.title}
                      </span>
                      {active && (
                        <span className="w-5 h-5 rounded-full bg-[#0071e3] text-white inline-flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <span className="text-[0.74rem] text-[#606d85] leading-[1.45] block">
                      {item.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="lg-kicker mb-2" style={{ color: "#0fa37c" }}>
              3. Optional add-ons
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="lg-tap flex items-center gap-3 p-3.5 rounded-[18px] glass-subwidget cursor-pointer text-[0.78rem] select-none min-h-[48px]">
                <input
                  type="checkbox"
                  checked={needGbp}
                  onChange={(e) => setNeedGbp(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#0071e3] shrink-0"
                />
                <span className="text-[#0d1220] font-semibold">
                  Google Maps Ranking (+₹3,000)
                </span>
              </label>

              <label className="lg-tap flex items-center gap-3 p-3.5 rounded-[18px] glass-subwidget cursor-pointer text-[0.78rem] select-none min-h-[48px]">
                <input
                  type="checkbox"
                  checked={needEmail}
                  onChange={(e) => setNeedEmail(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#0071e3] shrink-0"
                />
                <span className="text-[#0d1220] font-semibold">
                  Domain Email Suite (+₹2,000)
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT: Live Estimate Output Capsule */}
        <div className="glass-card-opaque p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0071e3]/11 text-[#0058b3] text-[0.72rem] font-bold mb-5">
              <span>Live Estimate</span>
            </div>

            <span className="text-[0.72rem] font-bold uppercase tracking-[0.06em] text-[#606d85] block">
              Ballpark Investment Range
            </span>
            <div className="text-[clamp(1.85rem,3.4vw,2.65rem)] font-extrabold tracking-[-0.04em] text-[#0d1220] leading-[1.08] mt-1.5 tabular-nums">
              ₹{minPrice.toLocaleString("en-IN")} &ndash; ₹{maxPrice.toLocaleString("en-IN")}
            </div>

            <div className="glass-well p-4 mt-5 space-y-2 text-[0.8rem]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#606d85] font-medium">Recommended</span>
                <span className="text-[#0d1220] font-bold text-right">{recommendedTier}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#606d85] font-medium">Business niche</span>
                <span className="text-[#0d1220] font-bold text-right">{businessType}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#606d85] font-medium">Turnaround</span>
                <span className="text-[#0fa37c] font-bold tabular-nums">7 Days Avg</span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <WhatsAppCTA
              message={prefilledText}
              label="Lock in Estimate on WhatsApp"
              variant="accent"
              size="lg"
              className="w-full"
            />
            <p className="text-center text-[0.72rem] text-[#606d85]">
              Fixed price confirmed before development begins. Zero lock-in.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
