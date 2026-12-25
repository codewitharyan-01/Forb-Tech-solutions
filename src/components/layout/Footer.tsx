import React from "react";
import Link from "next/link";
import { siteConfig } from "@/content/siteConfig";
import { ArrowUp, ArrowUpRight, MessageCircle, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappPrefill
  )}`;

  return (
    <footer className="relative pt-6 pb-6">
      <div className="lg-container">
        <div className="glass-tray space-y-2.5">
          {/* Top Accent CTA Bar */}
          <div className="glass-card-opaque p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0fa37c]/10 border border-[#0fa37c]/20 text-[0.7rem] font-bold text-[#0b7a5d] mb-2.5">
                <span className="lg-live-dot" aria-hidden="true" />
                <span>ForbTech Solutions &bull; Taking New Projects</span>
              </div>
              <h2 className="text-[clamp(1.4rem,2.6vw,2rem)] font-extrabold tracking-[-0.036em] text-[#0d1220] leading-[1.08]">
                Have an idea? Ship it live in 7 days.
              </h2>
              <p className="mt-1.5 text-[0.86rem] text-[#374157] leading-[1.52]">
                Direct access to principal architect Aryan. Fixed-price scope, zero retainers, 100% code ownership.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lg-tap inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-full glass-pill-accent text-white text-[0.84rem] font-bold whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Aryan</span>
              </a>
              <Link
                href="/contact"
                className="lg-tap group inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-full glass-pill-dark text-white text-[0.84rem] font-bold whitespace-nowrap"
              >
                <span>Get Blueprint</span>
                <ArrowUpRight className="w-4 h-4 lg-arrow" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 4-Column Compact Bento Directory */}
          <div className="bento-grid-4">
            <div className="glass-card-strong p-4 sm:p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-7 h-7 rounded-full glass-pill-dark flex items-center justify-center text-white font-extrabold text-[0.72rem] shrink-0">
                    F
                  </span>
                  <span className="font-extrabold text-[0.95rem] tracking-[-0.03em] text-[#0d1220]">
                    ForbTech
                  </span>
                </div>
                <p className="text-[0.76rem] text-[#374157] leading-[1.5]">
                  Websites, mobile apps, Google Maps SEO &amp; AI automation crafted in Gujarat.
                </p>
              </div>
              <p className="text-[0.7rem] font-semibold text-[#606d85] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#0071e3]" aria-hidden="true" />
                <span>{siteConfig.addressLocality}</span>
              </p>
            </div>

            <div className="glass-card-strong p-4 sm:p-5">
              <h4 className="lg-kicker mb-2">Solutions</h4>
              <ul className="space-y-1.5 text-[0.78rem] font-semibold text-[#374157]">
                <li><Link href="/services/website-development" className="hover:text-[#0071e3]">Web Engineering</Link></li>
                <li><Link href="/services/app-development" className="hover:text-[#0071e3]">Mobile Apps</Link></li>
                <li><Link href="/services/google-business-profile" className="hover:text-[#0071e3]">Maps SEO</Link></li>
                <li><Link href="/services/ai-automation" className="hover:text-[#0071e3]">AI &amp; WhatsApp Bots</Link></li>
              </ul>
            </div>

            <div className="glass-card-strong p-4 sm:p-5">
              <h4 className="lg-kicker mb-2" style={{ color: "#5e5ce6" }}>Gujarat Cities</h4>
              <ul className="space-y-1.5 text-[0.78rem] font-semibold text-[#374157]">
                <li><Link href="/website-development-ahmedabad" className="hover:text-[#0071e3]">Ahmedabad</Link></li>
                <li><Link href="/website-development-gandhinagar" className="hover:text-[#0071e3]">Gandhinagar</Link></li>
                <li><Link href="/website-development-surat" className="hover:text-[#0071e3]">Surat</Link></li>
                <li><Link href="/website-development-vadodara" className="hover:text-[#0071e3]">Vadodara</Link></li>
              </ul>
            </div>

            <div className="glass-card-strong p-4 sm:p-5 flex flex-col justify-between gap-3">
              <div>
                <h4 className="lg-kicker mb-2" style={{ color: "#0fa37c" }}>Direct Connect</h4>
                <div className="flex items-center gap-1.5">
                  <a href={`tel:${siteConfig.phone}`} aria-label="Call" className="lg-tap w-9 h-9 rounded-full glass-pill-white inline-flex items-center justify-center text-[#0071e3]">
                    <Phone className="w-3.5 h-3.5" />
                  </a>
                  <a href={`mailto:${siteConfig.email}`} aria-label="Email" className="lg-tap w-9 h-9 rounded-full glass-pill-white inline-flex items-center justify-center text-[#5e5ce6]">
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="lg-tap w-9 h-9 rounded-full glass-pill-white inline-flex items-center justify-center text-[#0fa37c]">
                    <MessageCircle className="w-3.5 h-3.5" />
                  </a>
                  {siteConfig.socials.github && (
                    <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="lg-tap w-9 h-9 rounded-full glass-pill-white inline-flex items-center justify-center text-[#0d1220]">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
              <p className="text-[0.72rem] font-bold text-[#606d85] tabular-nums">
                {siteConfig.phoneDisplay}
              </p>
            </div>
          </div>

          {/* Slim Bottom Bar */}
          <div className="glass-well px-4 py-2 rounded-full flex flex-col sm:flex-row items-center justify-between gap-2 text-[0.72rem] font-medium text-[#606d85]">
            <p className="tabular-nums">&copy; {year} ForbTech Solutions &bull; Gujarat, India</p>
            <div className="flex items-center gap-3.5">
              <Link href="/privacy" className="hover:text-[#0d1220]">Privacy</Link>
              <Link href="/terms" className="hover:text-[#0d1220]">Terms</Link>
              <Link href="/refund-policy" className="hover:text-[#0d1220]">Refunds</Link>
              <a href="#top" aria-label="Back to top" className="lg-tap inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full glass-pill-white text-[0.7rem] font-bold text-[#0d1220]">
                <span>Top</span>
                <ArrowUp className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
