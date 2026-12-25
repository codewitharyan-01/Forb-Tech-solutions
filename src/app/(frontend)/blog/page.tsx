import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/content/blog";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ArrowRight, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Local Business Tech & SEO Guides | ForbTech",
  description:
    "Practical guides on website costs, Google Maps ranking, and cutting delivery commissions for businesses across Gujarat and India.",
};

export default function BlogHubPage() {
  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb items={[{ label: "Blog" }]} className="mb-6" />

        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="lg-kicker mb-2">Practical Guides &bull; Plain Language</span>
          <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06]">
            Practical guides for digital business growth.
          </h1>
          <p className="mt-3.5 prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] prose-readable">
            Transparent analysis on software costs, Google Maps ranking factors, and direct WhatsApp customer conversion funnels.
          </p>
        </div>

        <div className="glass-tray">
          <div className="bento-grid-3">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="lg-hover-lift glass-card-strong p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[0.68rem] font-bold px-2.5 py-1 rounded-full bg-[#0071e3]/11 text-[#0058b3] truncate">
                      {post.category}
                    </span>
                    <span className="text-[0.72rem] text-[#606d85] font-semibold inline-flex items-center gap-1 shrink-0 tabular-nums">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h2 className="text-[1.15rem] font-extrabold text-[#0d1220] hover:text-[#0071e3] transition-colors mb-2 tracking-[-0.03em] leading-[1.2]">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="prose-justify text-[0.82rem] text-[#374157] leading-[1.56]">
                    {post.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#0d1220]/8 flex items-center justify-between gap-2">
                  <span className="text-[0.74rem] font-semibold text-[#606d85] tabular-nums">
                    {post.publishedDate}
                  </span>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="lg-tap group inline-flex items-center gap-1 text-[0.78rem] font-bold text-[#0071e3] hover:text-[#0058b3]"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
