import React from "react";
import type { Metadata } from "next";
import { ArrowRight, Code, Terminal, Paintbrush } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Careers & Engineering Network | ForbTech Solutions",
  description:
    "Collaborate with ForbTech Solutions on Next.js web platforms, mobile apps, and UI/UX engineering.",
};

const jobs = [
  {
    title: "UI / UX Design Partner",
    type: "Project Basis",
    location: "Remote (Gujarat / India)",
    salary: "Competitive INR",
    color: "#d97706",
    soft: "rgba(217, 119, 6, 0.12)",
    icon: Paintbrush,
  },
  {
    title: "Frontend Engineer (Next.js / React)",
    type: "Contract",
    location: "Remote (Gujarat / India)",
    salary: "Paid Project / Stipend",
    color: "#0071e3",
    soft: "rgba(0, 113, 227, 0.11)",
    icon: Code,
  },
  {
    title: "Mobile App Engineer (React Native / Flutter)",
    type: "Contract",
    location: "Remote",
    salary: "Project Basis",
    color: "#0fa37c",
    soft: "rgba(15, 163, 124, 0.11)",
    icon: Terminal,
  },
];

export default function CareersPage() {
  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb items={[{ label: "Careers" }]} className="mb-6" />

        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="lg-kicker mb-2">Engineering Network</span>
          <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06]">
            Build high-craft software with us.
          </h1>
          <p className="mt-3.5 prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] prose-readable">
            We collaborate with independent UI/UX designers, frontend developers, and mobile app specialists on client builds across India and globally.
          </p>
        </div>

        <div className="glass-tray mb-10">
          <div className="space-y-3">
            {jobs.map((job, index) => (
              <a
                key={index}
                href={`mailto:forbteck@gmail.com?subject=${encodeURIComponent(`Collaboration Inquiry: ${job.title}`)}`}
                className="lg-tap lg-hover-lift group glass-card-strong p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className="w-11 h-11 rounded-[16px] flex items-center justify-center shrink-0 border border-white/85"
                    style={{ backgroundColor: job.soft, color: job.color }}
                  >
                    <job.icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-[1.08rem] font-extrabold text-[#0d1220] group-hover:text-[#0071e3] transition-colors tracking-[-0.025em] truncate">
                      {job.title}
                    </h2>
                    <p className="text-[0.78rem] font-semibold text-[#606d85] mt-0.5">
                      {job.location} &bull; {job.type}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-5 pt-3 md:pt-0 border-t md:border-none border-[#0d1220]/8">
                  <span className="text-[0.82rem] font-bold text-[#374157] tabular-nums">
                    {job.salary}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[0.8rem] font-bold text-[#0071e3]">
                    <span>Apply</span>
                    <ArrowRight className="w-3.5 h-3.5 lg-arrow" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="glass-tray">
          <div className="glass-card-opaque p-7 sm:p-10 text-center">
            <span className="lg-kicker mb-2">Open Applications</span>
            <h2 className="text-[1.45rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-2">
              Do not see an exact role?
            </h2>
            <p className="text-[0.88rem] text-[#374157] max-w-md mx-auto mb-6 leading-[1.58]">
              We love meeting strong engineers and product designers. Send your GitHub or portfolio directly.
            </p>
            <a
              href="mailto:forbteck@gmail.com?subject=Portfolio Submission - ForbTech Network"
              className="lg-tap inline-flex items-center justify-center rounded-full glass-pill-dark text-white px-6 min-h-[44px] text-[0.84rem] font-semibold"
            >
              Email Portfolio to Aryan
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
