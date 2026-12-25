import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { servicesData } from "@/content/services";
import { projectsData } from "@/content/projects";
import { siteConfig } from "@/content/siteConfig";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { Accordion } from "@/components/ui/Accordion";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Check, X, ArrowRight } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.title} | ForbTech Solutions`,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | ForbTech`,
      description: service.shortDescription,
      url: `${siteConfig.siteUrl}/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedProjects = projectsData.filter((p) =>
    service.relevantProjects.includes(p.id)
  );

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    provider: {
      "@type": "ProfessionalService",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    areaServed: {
      "@type": "State",
      name: "Gujarat",
    },
    offers: {
      "@type": "Offer",
      price: service.startingPrice.replace(/[^0-9]/g, ""),
      priceCurrency: "INR",
    },
  };

  return (
    <div className="py-8 sm:py-12 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <div className="lg-container">
        <Breadcrumb
          items={[{ label: "Services", href: "/services" }, { label: service.title }]}
          className="mb-6"
        />

        <div className="glass-tray mb-10">
          <div className="glass-card-strong p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="lg-kicker tabular-nums">{service.deliveryTime} Turnaround</span>
              <span className="text-[#606d85]">&bull;</span>
              <span className="text-[0.76rem] font-bold text-[#0fa37c] tabular-nums">
                From {service.startingPrice}
              </span>
            </div>

            <h1 className="text-[clamp(1.95rem,3.8vw,3rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06] mb-4 max-w-3xl">
              {service.heroHeadline}
            </h1>

            <p className="prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] max-w-[60ch] mb-6">
              {service.heroSubhead}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <WhatsAppCTA
                size="lg"
                variant="accent"
                message={`Hi Aryan, I want to discuss ${service.title} (${service.startingPrice}) for my business.`}
                label={`Discuss ${service.title}`}
              />
              <Link
                href="#quote-form"
                className="lg-tap group inline-flex items-center gap-1.5 px-5 min-h-[48px] rounded-full glass-pill-white text-[0.86rem] font-semibold text-[#0d1220]"
              >
                <span>Get fixed scope quote</span>
                <ArrowRight className="w-4 h-4 lg-arrow" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Best suited vs Not suitable */}
        <div className="glass-tray mb-10">
          <div className="bento-grid-2">
            <div className="glass-card-strong p-6 sm:p-7">
              <span className="lg-kicker mb-2" style={{ color: "#0fa37c" }}>
                Ideal Fit
              </span>
              <h2 className="text-[1.2rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-4">
                Best suited for
              </h2>
              <ul className="space-y-3 text-[0.86rem] text-[#0d1220]">
                {service.whoItIsFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0fa37c] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-6 sm:p-7">
              <span className="lg-kicker mb-2 text-[#606d85]">Exclusions</span>
              <h2 className="text-[1.2rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-4">
                Not suitable for
              </h2>
              <ul className="space-y-3 text-[0.86rem] text-[#374157]">
                {service.whoItIsNotFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-[#606d85] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Deliverables */}
        <div className="mb-10">
          <SectionHeader
            eyebrow="Deliverables"
            title="Included with every build."
            subhead="Everything required for a verified, fast, and secure launch."
          />
          <div className="glass-tray">
            <div className="bento-grid-2">
              {service.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-card-strong px-5 py-4 flex items-start gap-3 text-[0.86rem] font-semibold text-[#0d1220]"
                >
                  <Check className="w-4 h-4 text-[#0fa37c] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Process */}
        <div className="mb-10">
          <SectionHeader
            eyebrow="Milestones"
            accentColor="#5e5ce6"
            title={`${service.deliveryTime} delivery roadmap.`}
          />
          <div className="glass-tray">
            <div className="bento-grid-4">
              {service.process.map((step) => (
                <div key={step.step} className="glass-card-strong p-5 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="lg-kicker text-[#5e5ce6] tabular-nums">
                        Stage 0{step.step}
                      </span>
                      <span className="text-[0.72rem] font-bold text-[#0071e3] tabular-nums">
                        {step.days}
                      </span>
                    </div>
                    <h3 className="text-[1.05rem] font-extrabold text-[#0d1220] mb-1.5">
                      {step.title}
                    </h3>
                    <p className="prose-justify text-[0.8rem] text-[#374157] leading-[1.54]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {relatedProjects.length > 0 && (
          <div className="mb-10">
            <SectionHeader
              eyebrow="Proof"
              title="Verified deployments in this category."
            />
            <div className="glass-tray">
              <div className="bento-grid-3">
                {relatedProjects.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mb-10">
          <SectionHeader eyebrow="Questions" title="Service inquiries." />
          <Accordion
            items={service.faqs.map((f, i) => ({
              id: `faq-${i}`,
              question: f.q,
              answer: f.a,
            }))}
          />
        </div>

        <div id="quote-form" className="glass-tray">
          <QuoteForm initialService={service.slug} />
        </div>
      </div>
    </div>
  );
}
