import { notFound } from "next/navigation";
import { Metadata } from "next";
import seoDataJson from "@/data/seo-pages.json";
import { projectsData } from "@/content/projects";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { DeliveryPipelines } from "@/components/sections/DeliveryPipelines";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Check } from "lucide-react";

interface SeoEntry {
  service: string;
  location: string;
  active?: boolean;
}

const seoData = seoDataJson as SeoEntry[];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = seoData.find(
    (p) => p.active && `${p.service}-in-${p.location}`.toLowerCase().replaceAll(" ", "-") === slug
  );

  if (!page) {
    return { title: "Not Found" };
  }

  return {
    title: `${page.service} in ${page.location} | ForbTech`,
    description: `Leading ${page.service} engineering experts in ${page.location}. Fast, scalable software, websites, and digital growth systems with 100% ownership.`,
  };
}

export default async function SeoLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = seoData.find(
    (p) => p.active && `${p.service}-in-${p.location}`.toLowerCase().replaceAll(" ", "-") === slug
  );

  if (!page) {
    notFound();
  }

  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb
          items={[{ label: "Solutions", href: "/services" }, { label: `${page.service} in ${page.location}` }]}
          className="mb-6"
        />

        <div className="glass-tray mb-10">
          <div className="glass-card-strong p-6 sm:p-9">
            <span className="lg-kicker mb-2">Regional IT Engineering &bull; {page.location}</span>
            <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06] mb-4">
              {page.service} in {page.location}.
            </h1>
            <p className="prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] max-w-[62ch] mb-6">
              ForbTech Solutions delivers high-speed {page.service.toLowerCase()} architecture tailored for enterprises and growing businesses in {page.location}. Fixed scope, sub-2s mobile performance, and 100% source code ownership.
            </p>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <WhatsAppCTA
                size="lg"
                variant="accent"
                label={`Discuss ${page.service}`}
                message={`Hi Aryan, I'm looking for ${page.service} in ${page.location}.`}
              />
            </div>
            <div className="glass-well p-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.8rem] font-semibold text-[#0d1220]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#0fa37c]" /> Fixed pricing blueprint
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#0071e3]" /> 7-day average launch
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#5e5ce6]" /> 100% ownership handover
              </span>
            </div>
          </div>
        </div>

        <DeliveryPipelines />

        <div className="mt-8 mb-10">
          <SectionHeader
            eyebrow="Verified Deployments"
            title="Live engineering case studies."
            subhead="Inspect production applications running on modern edge infrastructure."
          />
          <div className="glass-tray">
            <div className="bento-grid-3">
              {projectsData.slice(0, 3).map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        </div>

        <div className="glass-tray">
          <QuoteForm />
        </div>
      </div>
    </div>
  );
}
