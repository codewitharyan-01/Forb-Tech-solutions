import React from "react";
import Link from "next/link";
import { siteConfig } from "@/content/siteConfig";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  ArrowUp,
} from "lucide-react";

const quickJumps = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Process", href: "/process" },
  { label: "FAQ", href: "/faq" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappPrefill
  )}`;

  return (
    <footer className="relative pt-10 pb-8 sm:pt-14 sm:pb-10">
      <div className="lg-container">
        {/* Merged Footer Bento: Single Outer Liquid Glass Tray split into 2 Inner Capsules */}
        <div className="glass-tray">
          <div className="footer-bento-grid">
            {/* LEFT CAPSULE: Status pill, Brand, Description, Quick Jump Pills */}
            <div className="glass-card-strong p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0fa37c]/10 border border-[#0fa37c]/20 mb-5">
                  <span className="w-2 h-2 rounded-full bg-[#0fa37c] shrink-0" aria-hidden="true" />
                  <span className="text-[0.72rem] font-bold tracking-[0.02em] text-[#0b7a5d]">
                    Available for new builds &bull; Gujarat
                  </span>
                </div>

                <div className="flex items-center gap-2.5 mb-3.5">
                  <span className="w-9 h-9 rounded-full glass-pill-dark flex items-center justify-center text-white font-extrabold text-sm shrink-0">
                    F
                  </span>
                  <div>
                    <p className="font-extrabold text-xl tracking-[-0.036em] text-[#0d1220] leading-none">
                      ForbTech
                    </p>
                    <p className="text-[0.72rem] font-semibold text-[#606d85] mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#0071e3]" aria-hidden="true" />
                      <span>{siteConfig.addressLocality}, Gujarat</span>
                    </p>
                  </div>
                </div>

                <p className="prose-justify text-[0.87rem] text-[#374157] leading-[1.6] max-w-[46ch]">
                  High-speed business websites, Google Maps local ranking, and zero-commission WhatsApp ordering storefronts for clinics, restaurants, gyms, and retail brands across Gujarat. Every engagement ships with fixed pricing and 100% full code ownership.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                {quickJumps.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="lg-tap px-3.5 min-h-[38px] inline-flex items-center rounded-full glass-pill-white text-[0.78rem] font-semibold text-[#0d1220]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* RIGHT CAPSULE: 3-column primary action tray, icon rail, secondary CTA */}
            <div className="glass-card-strong p-6 sm:p-8 flex flex-col justify-between gap-6">
              {/* 3-Column Directory inside recessed tray */}
              <div className="glass-well p-4 sm:p-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-6">
                  <div className="min-w-0">
                    <h4 className="lg-kicker mb-3">Services</h4>
                    <ul className="space-y-2 text-[0.81rem] font-medium text-[#374157]">
                      <li>
                        <Link href="/services/website-development" className="hover:text-[#0071e3] transition-colors">
                          Websites
                        </Link>
                      </li>
                      <li>
                        <Link href="/services/google-business-profile" className="hover:text-[#0071e3] transition-colors">
                          Google Maps SEO
                        </Link>
                      </li>
                      <li>
                        <Link href="/services/ecommerce" className="hover:text-[#0071e3] transition-colors">
                          WhatsApp Store
                        </Link>
                      </li>
                      <li>
                        <Link href="/services/app-development" className="hover:text-[#0071e3] transition-colors">
                          App Portals
                        </Link>
                      </li>
                      <li>
                        <Link href="/services/ui-ux-design" className="hover:text-[#0071e3] transition-colors">
                          UI / UX Design
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="min-w-0">
                    <h4 className="lg-kicker mb-3" style={{ color: "#5e5ce6" }}>Cities</h4>
                    <ul className="space-y-2 text-[0.81rem] font-medium text-[#374157]">
                      <li>
                        <Link href="/website-development-ahmedabad" className="hover:text-[#0071e3] transition-colors">
                          Ahmedabad
                        </Link>
                      </li>
                      <li>
                        <Link href="/website-development-gandhinagar" className="hover:text-[#0071e3] transition-colors">
                          Gandhinagar
                        </Link>
                      </li>
                      <li>
                        <Link href="/website-development-surat" className="hover:text-[#0071e3] transition-colors">
                          Surat
                        </Link>
                      </li>
                      <li>
                        <Link href="/website-development-vadodara" className="hover:text-[#0071e3] transition-colors">
                          Vadodara
                        </Link>
                      </li>
                      <li>
                        <Link href="/website-development-rajkot" className="hover:text-[#0071e3] transition-colors">
                          Rajkot
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="min-w-0 col-span-2 sm:col-span-1">
                    <h4 className="lg-kicker mb-3" style={{ color: "#0fa37c" }}>Explore</h4>
                    <ul className="space-y-2 text-[0.81rem] font-medium text-[#374157]">
                      <li>
                        <Link href="/work" className="hover:text-[#0071e3] transition-colors">
                          6 Live Projects
                        </Link>
                      </li>
                      <li>
                        <Link href="/industries" className="hover:text-[#0071e3] transition-colors">
                          Industries
                        </Link>
                      </li>
                      <li>
                        <Link href="/testimonials" className="hover:text-[#0071e3] transition-colors">
                          Client Reviews
                        </Link>
                      </li>
                      <li>
                        <Link href="/blog" className="hover:text-[#0071e3] transition-colors">
                          Local Guides
                        </Link>
                      </li>
                      <li>
                        <Link href="/about" className="hover:text-[#0071e3] transition-colors">
                          About Aryan
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Icon Rail + Secondary CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="lg-tap w-10 h-10 rounded-full glass-pill-white inline-flex items-center justify-center text-[#0fa37c]"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    aria-label="Call ForbTech"
                    className="lg-tap w-10 h-10 rounded-full glass-pill-white inline-flex items-center justify-center text-[#0071e3]"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    aria-label="Email ForbTech"
                    className="lg-tap w-10 h-10 rounded-full glass-pill-white inline-flex items-center justify-center text-[#5e5ce6]"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  {siteConfig.socials.github && (
                    <a
                      href={siteConfig.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="lg-tap w-10 h-10 rounded-full glass-pill-white inline-flex items-center justify-center text-[#0d1220]"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                      </svg>
                    </a>
                  )}
                  {siteConfig.socials.linkedin && (
                    <a
                      href={siteConfig.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="lg-tap w-10 h-10 rounded-full glass-pill-white inline-flex items-center justify-center text-[#0071e3]"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                      </svg>
                    </a>
                  )}
                </div>

                <Link
                  href="/contact"
                  className="lg-tap group inline-flex items-center justify-center gap-2 glass-pill-dark px-5 min-h-[42px] text-[0.82rem] font-semibold whitespace-nowrap"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Slim Recessed Bottom Signature Pill Bar */}
          <div className="mt-3 glass-well px-4 sm:px-5 py-3 rounded-full flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[0.75rem] font-medium text-[#606d85]">
            <p className="text-center sm:text-left tabular-nums">
              &copy; {currentYear} ForbTech &bull; {siteConfig.phoneDisplay} &bull; {siteConfig.openingHours}
            </p>
            <div className="flex items-center flex-wrap justify-center gap-x-4 gap-y-1.5">
              <Link href="/privacy" className="hover:text-[#0d1220] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#0d1220] transition-colors">
                Terms
              </Link>
              <Link href="/refund-policy" className="hover:text-[#0d1220] transition-colors">
                Refund Policy
              </Link>
              <a
                href="#top"
                aria-label="Back to top"
                className="lg-tap inline-flex items-center gap-1 px-3 py-1 rounded-full glass-pill-white text-[0.72rem] font-bold text-[#0d1220]"
              >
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
