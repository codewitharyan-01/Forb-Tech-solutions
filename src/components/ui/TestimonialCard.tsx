import React from "react";
import Link from "next/link";
import { TestimonialItem } from "@/content/testimonials";
import { Star, ChevronRight } from "lucide-react";

interface TestimonialCardProps {
  testimonial: TestimonialItem;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="glass-card-strong p-6 flex flex-col justify-between gap-6">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-0.5 text-[#d97706]">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-current" />
            ))}
          </div>
          <span className="text-[0.68rem] font-bold px-2.5 py-0.5 rounded-full bg-[#0fa37c]/11 text-[#0b7a5d] border border-[#0fa37c]/20 whitespace-nowrap">
            Verified
          </span>
        </div>

        <p className="prose-justify text-[0.88rem] text-[#0d1220] leading-[1.6] font-normal">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      <div className="pt-4 border-t border-[#0d1220]/8 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.86rem] font-bold text-[#0d1220] tracking-[-0.015em] truncate">
            {testimonial.name}
          </p>
          <p className="text-[0.74rem] text-[#606d85] truncate">
            {testimonial.business} &bull; {testimonial.location}
          </p>
        </div>

        {testimonial.projectSlug && (
          <Link
            href={`/work/${testimonial.projectSlug}`}
            className="lg-tap group shrink-0 inline-flex items-center gap-0.5 text-[0.76rem] font-bold text-[#0071e3] hover:text-[#0058b3] whitespace-nowrap"
          >
            <span>Case study</span>
            <ChevronRight className="w-3.5 h-3.5 lg-arrow" />
          </Link>
        )}
      </div>
    </div>
  );
}
