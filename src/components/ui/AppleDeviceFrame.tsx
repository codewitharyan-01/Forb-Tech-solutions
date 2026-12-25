"use client";

import React, { useState } from "react";
import { ShieldCheck, Zap, Star, MessageSquare, ArrowUpRight, Globe } from "lucide-react";
import { SegmentedControl } from "@/components/ui/SegmentedControl";

interface ShowcaseProject {
  id: string;
  name: string;
  shortLabel: string;
  category: string;
  city: string;
  url: string;
  displayUrl: string;
  headline: string;
  tagline: string;
  rating: string;
  reviews: string;
  speed: string;
  metric: string;
  ctaText: string;
  accentColor: string;
  accentSoft: string;
}

const projects: ShowcaseProject[] = [
  {
    id: "anaya",
    name: "Anaya Dental Care",
    shortLabel: "Dental",
    category: "Healthcare & Clinic",
    city: "Nikol, Ahmedabad",
    url: "https://anaya-dental-care.vercel.app/",
    displayUrl: "anayadentalcare.in",
    headline: "Painless Dental Treatments for Families.",
    tagline:
      "Transparent treatment fees, doctor credentials, and instant 1-tap WhatsApp consultation booking.",
    rating: "4.9",
    reviews: "148+ reviews",
    speed: "0.8s 4G",
    metric: "Sub-1s Load",
    ctaText: "Book Consultation",
    accentColor: "#0071e3",
    accentSoft: "rgba(0, 113, 227, 0.11)",
  },
  {
    id: "fitness",
    name: "Life Fitness Gym",
    shortLabel: "Gym",
    category: "Fitness & Wellness",
    city: "Nikol, Ahmedabad",
    url: "https://hardcore-nikol.vercel.app/",
    displayUrl: "lifefitnessnikol.com",
    headline: "Transform Your Physique. Certified Trainers.",
    tagline:
      "Membership pricing calculator, batch timing schedules, and zero-commission free trial passes.",
    rating: "4.9",
    reviews: "210+ reviews",
    speed: "0.9s 4G",
    metric: "+280% Walk-ins",
    ctaText: "Claim 1-Day Trial",
    accentColor: "#0fa37c",
    accentSoft: "rgba(15, 163, 124, 0.11)",
  },
  {
    id: "sweets",
    name: "Bhavnagari Bateta",
    shortLabel: "Food",
    category: "Food & Confectionery",
    city: "Gujarat",
    url: "https://buntykakabhavnagari.github.io/Banti-Kaka-Bhavnagari-Bateta-Bhungla/",
    displayUrl: "bantikaka.in",
    headline: "Authentic Street Food Ordered Direct.",
    tagline:
      "Bypassed 30% aggregator commissions with a direct WhatsApp instant ordering digital menu.",
    rating: "4.8",
    reviews: "320+ reviews",
    speed: "0.7s 4G",
    metric: "0% Commission",
    ctaText: "Order via WhatsApp",
    accentColor: "#d97706",
    accentSoft: "rgba(217, 119, 6, 0.12)",
  },
  {
    id: "empire",
    name: "Empire 799",
    shortLabel: "Store",
    category: "E-Commerce Retail",
    city: "Gujarat",
    url: "https://empire799.com/",
    displayUrl: "empire799.com",
    headline: "Fast Mobile Storefront Built to Convert.",
    tagline:
      "Instant product filtering, responsive mobile cart drawer, and optimized checkout progression.",
    rating: "4.9",
    reviews: "185+ reviews",
    speed: "1.1s 4G",
    metric: "Sub-2s Catalog",
    ctaText: "Open Storefront",
    accentColor: "#5e5ce6",
    accentSoft: "rgba(94, 92, 230, 0.11)",
  },
];

export function AppleDeviceFrame() {
  const [activeId, setActiveId] = useState(projects[0].id);
  const activeProject = projects.find((p) => p.id === activeId) || projects[0];

  return (
    <div className="w-full min-w-0 flex flex-col gap-3">
      {/* Top Sliding Segmented Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="inline-flex items-center gap-1.5 text-[0.74rem] font-bold text-[#606d85]">
          <Globe className="w-3.5 h-3.5 text-[#0071e3]" aria-hidden="true" />
          <span>Interactive Live Preview</span>
        </div>

        <SegmentedControl
          ariaLabel="Select live client preview"
          options={projects.map((p) => ({ id: p.id, label: p.shortLabel }))}
          value={activeId}
          onChange={setActiveId}
        />
      </div>

      {/* Browser Capsule inside nested liquid glass */}
      <div className="glass-card-opaque overflow-x-clip flex flex-col">
        {/* Browser Chrome Bar */}
        <div className="px-3.5 sm:px-4 py-2.5 border-b border-[#0d1220]/8 bg-[#f4f8ff] rounded-t-[inherit] flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#e11d48]/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#d97706]/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#0fa37c]/70" />
          </div>

          <div className="flex-1 min-w-0 max-w-[260px] mx-auto">
            <div className="flex items-center justify-center gap-1.5 rounded-full bg-white border border-[#0d1220]/8 px-3 py-1 text-[0.72rem] text-[#0d1220] font-semibold truncate">
              <ShieldCheck className="w-3 h-3 text-[#0fa37c] shrink-0" aria-hidden="true" />
              <span className="truncate">{activeProject.displayUrl}</span>
            </div>
          </div>

          <a
            href={activeProject.url}
            target="_blank"
            rel="noopener noreferrer"
            className="lg-tap shrink-0 inline-flex items-center gap-1 text-[0.72rem] font-bold text-[#0071e3] hover:text-[#0058b3]"
          >
            <span className="hidden sm:inline">Visit</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Viewport Canvas */}
        <div className="p-5 sm:p-6 flex flex-col justify-between gap-5 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-[0.74rem] min-w-0">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: activeProject.accentColor }}
                aria-hidden="true"
              />
              <span className="font-bold text-[#0d1220] truncate">{activeProject.city}</span>
              <span className="text-[#606d85] truncate hidden sm:inline">
                &bull; {activeProject.category}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0fa37c]/11 text-[#0b7a5d] text-[0.7rem] font-bold tabular-nums">
                <Zap className="w-3 h-3" aria-hidden="true" />
                <span>{activeProject.speed}</span>
              </span>
              <span
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.7rem] font-bold tabular-nums"
                style={{
                  backgroundColor: activeProject.accentSoft,
                  color: activeProject.accentColor,
                }}
              >
                {activeProject.metric}
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1 text-[#d97706] mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              ))}
              <span className="text-[0.74rem] font-bold text-[#0d1220] ml-1 tabular-nums">
                {activeProject.rating} ({activeProject.reviews})
              </span>
            </div>

            <h3 className="text-[1.35rem] sm:text-[1.55rem] font-extrabold tracking-[-0.034em] text-[#0d1220] leading-[1.12] mb-2">
              {activeProject.headline}
            </h3>

            <p className="prose-justify text-[0.84rem] text-[#374157] leading-[1.56] mb-5">
              {activeProject.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="lg-tap inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-full text-[0.8rem] font-semibold text-white"
                style={{ backgroundColor: activeProject.accentColor }}
              >
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{activeProject.ctaText}</span>
              </a>
              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="lg-tap inline-flex items-center justify-center gap-1 px-4 min-h-[42px] rounded-full glass-pill-white text-[0.8rem] font-semibold text-[#0d1220]"
              >
                <span>Inspect Live</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="pt-3 border-t border-[#0d1220]/8 flex items-center justify-between gap-2 text-[0.71rem] font-semibold text-[#606d85]">
            <span className="truncate">100% Client Ownership &bull; Next.js Edge</span>
            <span className="text-[#0fa37c] font-bold tabular-nums shrink-0">99/100</span>
          </div>
        </div>
      </div>
    </div>
  );
}
