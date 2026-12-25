import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projectsData } from "@/content/projects";
import { siteConfig } from "@/content/siteConfig";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { ArrowUpRight, Check, ArrowRight } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} Case Study | ${project.category}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} Case Study | ForbTech`,
      description: project.summary,
      url: `${siteConfig.siteUrl}/work/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb
          items={[{ label: "Our Work", href: "/work" }, { label: project.title }]}
          className="mb-6"
        />

        <div className="glass-tray mb-8">
          <div className="glass-card-strong p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="lg-kicker">{project.category}</span>
              <span className="text-[#606d85]">&bull;</span>
              <span className="text-[0.76rem] font-bold text-[#606d85]">
                Client: {project.client}
              </span>
            </div>

            <h1 className="text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06] mb-4">
              {project.title}
            </h1>

            <p className="prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] max-w-[60ch] mb-6">
              {project.summary}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lg-tap inline-flex items-center gap-1.5 px-5 min-h-[44px] rounded-full glass-pill-dark text-white text-[0.84rem] font-semibold"
              >
                <span>Visit live site</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <WhatsAppCTA
                size="md"
                variant="accent"
                label="Discuss a similar build"
                message={`Hi Aryan, I reviewed your case study for ${project.title} and want something similar.`}
              />
            </div>
          </div>
        </div>

        <div className="glass-tray mb-8">
          <div className="bento-grid-3">
            <div className="glass-card-strong p-6">
              <span className="lg-kicker text-[#606d85] block mb-2">The Challenge</span>
              <p className="prose-justify text-[0.88rem] text-[#374157] leading-[1.6]">
                {project.problem}
              </p>
            </div>

            <div className="glass-card-strong p-6">
              <span className="lg-kicker block mb-2">Engineered Solution</span>
              <p className="prose-justify text-[0.88rem] text-[#374157] leading-[1.6]">
                {project.solution}
              </p>
            </div>

            <div className="glass-card-opaque p-6">
              <span className="lg-kicker block mb-2" style={{ color: "#0fa37c" }}>
                Measurable Outcome
              </span>
              <p className="prose-justify text-[0.88rem] text-[#0d1220] font-semibold leading-[1.6]">
                {project.measurableResult}
              </p>
            </div>
          </div>
        </div>

        <div className="glass-tray mb-8">
          <div className="bento-grid-main">
            <div className="glass-card-strong p-6 sm:p-7">
              <h2 className="text-[1.2rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-4">
                Deliverables Included
              </h2>
              <div className="bento-grid-2">
                {project.deliverables.map((d, i) => (
                  <div
                    key={i}
                    className="glass-well px-4 py-3 flex items-start gap-2.5 text-[0.82rem] font-semibold text-[#0d1220]"
                  >
                    <Check className="w-4 h-4 text-[#0fa37c] shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card-strong p-6 sm:p-7 flex flex-col justify-between gap-4">
              <div>
                <h2 className="text-[1.2rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-2">
                  Tech Stack
                </h2>
                <p className="text-[0.82rem] text-[#606d85] mb-4">
                  Production tooling ensuring sub-2s 4G load speed:
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techUsed.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 text-[0.76rem] font-bold rounded-full bg-white/85 border border-white text-[#0d1220]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {project.testimonial && (
          <div className="glass-tray mb-8">
            <div className="glass-card-opaque p-6 sm:p-8">
              <span className="lg-kicker mb-2" style={{ color: "#d97706" }}>
                Client Feedback
              </span>
              <p className="prose-justify text-[1.05rem] text-[#0d1220] font-medium leading-[1.6] mb-3">
                &ldquo;{project.testimonial.quote}&rdquo;
              </p>
              <p className="text-[0.8rem] font-bold text-[#606d85]">
                &mdash; {project.testimonial.author}, {project.testimonial.designation}
              </p>
            </div>
          </div>
        )}

        <div className="glass-tray">
          <div className="glass-well px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href={`/work/${nextProject.slug}`}
              className="lg-tap group inline-flex items-center gap-1.5 text-[0.84rem] font-bold text-[#0071e3] hover:text-[#0058b3]"
            >
              <span>Next case study: {nextProject.title}</span>
              <ArrowRight className="w-4 h-4 lg-arrow" />
            </Link>

            <WhatsAppCTA
              size="md"
              variant="accent"
              label="Discuss Your Project"
              message={`Hi Aryan, I was reading the ${project.title} case study and want to get a quote for my business.`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
