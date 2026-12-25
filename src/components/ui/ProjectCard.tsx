import React from "react";
import Link from "next/link";
import { ProjectItem } from "@/content/projects";
import { ArrowUpRight, ChevronRight } from "lucide-react";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="glass-card-strong p-6 flex flex-col justify-between gap-5">
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-[0.7rem] font-bold px-2.5 py-1 rounded-full bg-[#0071e3]/11 text-[#0058b3] border border-[#0071e3]/18 truncate">
            {project.category}
          </span>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lg-tap shrink-0 inline-flex items-center gap-1 text-[0.74rem] font-semibold text-[#606d85] hover:text-[#0071e3]"
          >
            <span>Live</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <h3 className="text-[1.2rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-1">
          {project.title}
        </h3>
        <p className="text-[0.75rem] font-medium text-[#606d85] mb-4">
          Client: {project.client}
        </p>

        <div className="space-y-3 mb-4 text-[0.82rem] text-[#374157] leading-[1.56]">
          <div>
            <span className="font-bold text-[#0d1220] block mb-0.5 text-[0.76rem]">Challenge</span>
            <p className="prose-justify">{project.problem}</p>
          </div>
          <div>
            <span className="font-bold text-[#0d1220] block mb-0.5 text-[0.76rem]">Solution</span>
            <p className="prose-justify">{project.solution}</p>
          </div>
        </div>

        <div className="glass-well p-3.5 mb-4 text-[0.78rem]">
          <span className="lg-kicker block mb-1" style={{ color: "#0fa37c" }}>
            Outcome
          </span>
          <p className="text-[#0d1220] font-medium leading-[1.5]">
            {project.measurableResult}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.techUsed.map((tech, idx) => (
            <span
              key={idx}
              className="text-[0.7rem] font-semibold px-2.5 py-0.5 rounded-full bg-white/75 text-[#374157] border border-white/90"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-[#0d1220]/8 flex items-center justify-between gap-2">
        <Link
          href={`/work/${project.slug}`}
          className="lg-tap group inline-flex items-center gap-0.5 text-[0.78rem] font-bold text-[#0071e3] hover:text-[#0058b3]"
        >
          <span>Case study</span>
          <ChevronRight className="w-3.5 h-3.5 lg-arrow" />
        </Link>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="lg-tap inline-flex items-center gap-1 text-[0.76rem] font-semibold px-3.5 min-h-[36px] rounded-full glass-pill-dark text-white"
        >
          <span>View live</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
