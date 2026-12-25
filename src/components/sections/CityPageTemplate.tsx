import React from "react";
import Link from "next/link";
import { CityItem } from "@/content/cities";
import { siteConfig } from "@/content/siteConfig";
import { projectsData } from "@/content/projects";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { Accordion } from "@/components/ui/Accordion";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Check, ArrowRight } from "lucide-react";

interface CityPageTemplateProps {
  city: CityItem;
}

export function CityPageTemplate({ city }: CityPageTemplateProps) {
  const localProjects = projectsData.slice(0, 3);

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${siteConfig.brandName} - ${city.cityName}`,
    description: city.metaDescription,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: city.cityName,
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: city.cityName,
    },
    url: `${siteConfig.siteUrl}/${city.slug}`,
  };

  return (
    <div className="py-8 sm:py-12 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      <div className="lg-container">
        <Breadcrumb items={[{ label: city.title }]} className="mb-6" />

        <div className="glass-tray mb-10">
          <div className="glass-card-strong p-6 sm:p-9">
            <span className="lg-kicker mb-2">Service Area &bull; {city.cityName}, Gujarat</span>
            <h1 className="text-[clamp(1.95rem,3.8vw,3rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06] mb-4 max-w-3xl">
              {city.headline}
            </h1>
            <p className="prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] max-w-[60ch] mb-6">
              {city.subhead}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <WhatsAppCTA
                size="lg"
                variant="accent"
                label={`Chat About ${city.cityName} Build`}
                message={`Hi Aryan, I run a business in ${city.cityName} and want to discuss building a website.`}
              />
              <Link
                href="#quote-form"
                className="lg-tap group inline-flex items-center gap-1.5 px-5 min-h-[48px] rounded-full glass-pill-white text-[0.86rem] font-semibold text-[#0d1220]"
              >
                <span>Get free quote</span>
                <ArrowRight className="w-4 h-4 lg-arrow" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="glass-tray mb-10">
          <div className="bento-grid-main">
            <div className="glass-card-strong p-6 sm:p-7 space-y-4">
              <h2 className="text-[1.35rem] font-extrabold text-[#0d1220] tracking-[-0.03em]">
                Why Businesses in {city.cityName} Need Speed
              </h2>
              <p className="prose-justify text-[0.88rem] text-[#374157] leading-[1.62]">
                {city.localContext}
              </p>
              <div className="glass-well p-4 space-y-2.5 text-[0.82rem] font-semibold text-[#0d1220]">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0fa37c] shrink-0 mt-0.5" />
                  <span>On-page Local SEO schema targeted specifically to {city.cityName}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0071e3] shrink-0 mt-0.5" />
                  <span>1-Tap WhatsApp and call buttons for mobile buyers</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#5e5ce6] shrink-0 mt-0.5" />
                  <span>Google Maps #1 optimization &amp; review QR funnels</span>
                </div>
              </div>
            </div>

            <div className="glass-card-opaque p-6 sm:p-7 space-y-5">
              <div>
                <span className="lg-kicker mb-2.5" style={{ color: "#5e5ce6" }}>
                  Key Areas Served
                </span>
                <ul className="space-y-2 text-[0.82rem] font-semibold text-[#374157]">
                  {city.keyAreas.map((area, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0071e3]" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#0d1220]/8">
                <span className="lg-kicker mb-2.5" style={{ color: "#0fa37c" }}>
                  Local Industries
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {city.popularIndustries.map((ind, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-[0.72rem] font-bold rounded-full bg-white border border-[#0d1220]/8 text-[#0d1220]"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-10">
          <SectionHeader
            eyebrow="Proof"
            title="Recent deployments in Gujarat."
            subhead="Tested on Indian mobile networks with sub-2s load speeds."
          />
          <div className="glass-tray">
            <div className="bento-grid-3">
              {localProjects.map((proj) => (
                <ProjectCard key={proj.id} project={proj} />
              ))}
            </div>
          </div>
        </div>

        <div className="mb-10">
          <SectionHeader
            eyebrow="Local Inquiries"
            title={`Website development in ${city.cityName}.`}
          />
          <Accordion
            items={city.localFaqs.map((f, i) => ({
              id: `faq-city-${i}`,
              question: f.q,
              answer: f.a,
            }))}
          />
        </div>

        <div id="quote-form" className="glass-tray">
          <QuoteForm initialService="website-development" />
        </div>
      </div>
    </div>
  );
}
