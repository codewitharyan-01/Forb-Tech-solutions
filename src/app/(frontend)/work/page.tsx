import React from "react";
import type { Metadata } from "next";
import { projectsData } from "@/content/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";

export const metadata: Metadata = {
  title: "Our Work & Case Studies | 6 Verified Live Projects",
  description:
    "Explore 6 live projects built for Gujarat clinics, gyms, restaurants, and retail stores. Test our speed, inspect the code, and read real client results.",
};

export default function WorkPage() {
  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb items={[{ label: "Our Work" }]} className="mb-6" />

        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="lg-kicker mb-2">Portfolio &bull; Verified Live</span>
          <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06]">
            Software built for Gujarat businesses.
          </h1>
          <p className="mt-3.5 prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] prose-readable">
            No mockups of imaginary brands. Every project below is live on the internet, built for an active business owner, and tested on real mobile networks.
          </p>
        </div>

        <div className="glass-tray mb-8">
          <div className="bento-grid-3">
            {projectsData.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        <div className="glass-tray">
          <div className="glass-card-opaque p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div>
              <h2 className="text-[1.35rem] sm:text-[1.55rem] font-extrabold text-[#0d1220] tracking-[-0.032em] mb-1.5">
                Interested in a similar build for your business?
              </h2>
              <p className="text-[0.86rem] text-[#374157] max-w-lg leading-[1.56]">
                Message founder Aryan directly on WhatsApp. We can discuss your niche and deliver a finished site in 7 to 10 days.
              </p>
            </div>

            <WhatsAppCTA
              size="lg"
              variant="accent"
              label="Chat on WhatsApp"
              message="Hi Aryan, I saw your live projects on ForbTech and want to discuss building something similar for my business."
              className="shrink-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
