import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industriesData } from "@/content/industries";
import { projectsData } from "@/content/projects";
import { siteConfig } from "@/content/siteConfig";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Check } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return industriesData.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.slug === slug);

  if (!industry) {
    return { title: "Industry Not Found" };
  }

  return {
    title: `${industry.title} Digital & IT Solutions | ForbTech`,
    description: industry.headline,
    openGraph: {
      title: `${industry.title} Solutions | ForbTech`,
      description: industry.headline,
      url: `${siteConfig.siteUrl}/industries/${industry.slug}`,
    },
  };
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.slug === slug);

  if (!industry) {
    notFound();
  }

  const exampleProject = projectsData.find((p) => p.slug === industry.exampleProjectSlug);

  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb
          items={[{ label: "Industries", href: "/industries" }, { label: industry.title }]}
          className="mb-6"
        />

        <div className="glass-tray mb-10">
          <div className="glass-card-strong p-6 sm:p-9">
            <span className="lg-kicker mb-2" style={{ color: "#5e5ce6" }}>
              Sector Blueprint &bull; {industry.title}
            </span>
            <h1 className="text-[clamp(1.95rem,3.8vw,3rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06] mb-4 max-w-4xl">
              {industry.headline}
            </h1>
            <p className="prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] max-w-[60ch] mb-6">
              Stop losing high-intent buyers to competitors with better Google visibility. We engineer dedicated conversion funnels built specifically for {industry.title.toLowerCase()}.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <WhatsAppCTA
                size="lg"
                variant="accent"
                label={`Discuss ${industry.title}`}
                message={`Hi Aryan, I run a ${industry.title} business and want to discuss digital setup.`}
              />
              <Button href="#quote-form" variant="secondary" size="lg">
                Get Fixed Scope Quote
              </Button>
            </div>
          </div>
        </div>

        <div className="glass-tray mb-10">
          <div className="bento-grid-2">
            <div className="glass-card p-6 sm:p-7">
              <span className="lg-kicker text-[#e11d48] mb-2">Common Bottlenecks</span>
              <h2 className="text-[1.25rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-4">
                Challenges holding growth back
              </h2>
              <ul className="space-y-3 text-[0.86rem] text-[#374157]">
                {industry.painPoints.map((pain, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-bold text-[#e11d48] shrink-0">&bull;</span>
                    <span className="leading-[1.56]">{pain}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card-opaque p-6 sm:p-7">
              <span className="lg-kicker text-[#0fa37c] mb-2">The Architecture</span>
              <h2 className="text-[1.25rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-4">
                What we engineer to solve them
              </h2>
              <ul className="space-y-3 text-[0.86rem] text-[#0d1220] font-medium">
                {industry.whatWeBuild.map((sol, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0fa37c] shrink-0 mt-0.5" />
                    <span className="leading-[1.56]">{sol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {exampleProject && (
          <div className="mb-10">
            <SectionHeader
              eyebrow="Proven Deployment"
              title={`Live Case Study: ${exampleProject.title}`}
              subhead="Inspect a real production build in this sector."
            />
            <div className="glass-tray max-w-2xl">
              <ProjectCard project={exampleProject} />
            </div>
          </div>
        )}

        <div id="quote-form" className="glass-tray">
          <QuoteForm initialService="website-development" />
        </div>
      </div>
    </div>
  );
}
