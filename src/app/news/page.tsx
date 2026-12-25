"use client";

import { useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import blogsDataJson from "@/data/blogs.json";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { X, ArrowRight } from "lucide-react";

interface NewsPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category?: string;
  date: string;
  active?: boolean;
}

const blogs = blogsDataJson as NewsPost[];

export default function NewsIndex() {
  const publishedBlogs = blogs
    .filter((b) => b.active !== false)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const [selectedBlog, setSelectedBlog] = useState<NewsPost | null>(null);

  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container">
        <Breadcrumb items={[{ label: "Intelligence HQ" }]} className="mb-6" />

        <div className="max-w-3xl mb-8 sm:mb-10">
          <span className="lg-kicker mb-2">Intelligence HQ &bull; Engineering Insights</span>
          <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold text-[#0d1220] tracking-[-0.04em] leading-[1.06]">
            Enterprise technology &amp; AI briefings.
          </h1>
          <p className="mt-3.5 prose-justify text-[0.95rem] sm:text-[1.02rem] text-[#374157] leading-[1.6] prose-readable">
            Architectural breakdowns, cloud strategies, and technical briefings on AI automation and scalable web systems.
          </p>
        </div>

        {publishedBlogs.length === 0 ? (
          <div className="glass-tray">
            <div className="glass-card-strong p-10 text-center">
              <h2 className="text-xl font-extrabold text-[#0d1220] mb-2">No Articles Yet</h2>
              <p className="text-[0.88rem] text-[#606d85]">
                Explore our practical Gujarat business guides in the main Blog section.
              </p>
            </div>
          </div>
        ) : (
          <div className="glass-tray">
            <div className="bento-grid-3">
              {publishedBlogs.map((blog) => (
                <Link
                  href={`/news/${blog.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedBlog(blog);
                  }}
                  key={blog.id}
                  className="lg-tap lg-hover-lift group glass-card-strong p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[0.68rem] font-bold px-2.5 py-1 rounded-full bg-[#0071e3]/11 text-[#0058b3]">
                        {blog.category || "Technology"}
                      </span>
                      <span className="text-[0.72rem] font-semibold text-[#606d85] tabular-nums">
                        {new Date(blog.date).toLocaleDateString()}
                      </span>
                    </div>

                    <h2 className="text-[1.15rem] font-extrabold tracking-[-0.03em] text-[#0d1220] group-hover:text-[#0071e3] transition-colors mb-2 leading-[1.2]">
                      {blog.title}
                    </h2>
                    <p className="prose-justify text-[0.82rem] text-[#374157] leading-[1.55] line-clamp-3">
                      {blog.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#0d1220]/8 inline-flex items-center gap-1.5 text-[0.78rem] font-bold text-[#0071e3]">
                    <span>Read Briefing</span>
                    <ArrowRight className="w-3.5 h-3.5 lg-arrow" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedBlog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0d1220]/35 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="lg-expand-in glass-sheet-surface w-full max-w-3xl max-h-[88vh] rounded-[30px] overflow-hidden flex flex-col relative">
            <button
              type="button"
              onClick={() => setSelectedBlog(null)}
              aria-label="Close briefing"
              className="lg-tap absolute top-4 right-4 z-10 w-9 h-9 rounded-full glass-pill-white flex items-center justify-center text-[#0d1220] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="overflow-y-auto p-6 sm:p-10">
              <div className="mb-6 pb-5 border-b border-[#0d1220]/10 pr-10">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[0.7rem] font-bold px-2.5 py-1 rounded-full bg-[#0071e3]/11 text-[#0058b3]">
                    {selectedBlog.category || "Technology"}
                  </span>
                  <span className="text-[0.74rem] font-semibold text-[#606d85] tabular-nums">
                    {new Date(selectedBlog.date).toLocaleDateString()}
                  </span>
                </div>
                <h2 className="text-[1.6rem] sm:text-[2.1rem] font-extrabold text-[#0d1220] tracking-[-0.036em] leading-[1.12]">
                  {selectedBlog.title}
                </h2>
              </div>

              <article className="space-y-4 text-[0.94rem] text-[#374157] leading-[1.66]">
                <ReactMarkdown>{selectedBlog.content}</ReactMarkdown>
              </article>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
