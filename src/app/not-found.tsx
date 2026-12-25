import React from "react";
import Link from "next/link";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { Button } from "@/components/ui/Button";
import { Home } from "lucide-react";

const quickLinks = [
  { label: "Homepage", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
  { label: "Guides", href: "/blog" },
];

export default function NotFound() {
  return (
    <div className="py-12 sm:py-20 relative">
      <div className="lg-container max-w-2xl">
        <div className="glass-tray">
          <div className="glass-card-strong p-7 sm:p-10 text-center space-y-6">
            <div>
              <span className="text-[4.5rem] sm:text-[5.5rem] font-extrabold text-[#0d1220] tracking-[-0.05em] leading-none block mb-2 tabular-nums">
                404
              </span>
              <h1 className="text-[1.7rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-2">
                Page not found.
              </h1>
              <p className="text-[0.92rem] text-[#374157] leading-[1.58] max-w-md mx-auto">
                The page you requested could not be located. Jump back into our core engineering routes below.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {quickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="lg-tap min-h-[44px] inline-flex items-center justify-center rounded-full glass-pill-white text-[0.82rem] font-bold text-[#0d1220]"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button href="/" variant="primary" size="md" icon={<Home className="w-4 h-4" />}>
                Back to Home
              </Button>
              <WhatsAppCTA size="md" variant="accent" label="Ask Aryan on WhatsApp" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
