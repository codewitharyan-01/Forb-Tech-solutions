import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts } from "@/content/blog";
import { siteConfig } from "@/content/siteConfig";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { Clock, Calendar, User, ArrowLeft } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    openGraph: {
      title: post.title,
      description: post.summary,
      url: `${siteConfig.siteUrl}/blog/${post.slug}`,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.summary,
    author: {
      "@type": "Person",
      name: "Aryan",
      jobTitle: "Founder at ForbTech",
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.siteUrl}/blog/${post.slug}`,
    },
    datePublished: "2024-10-01",
  };

  return (
    <article className="py-8 sm:py-12 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="lg-container max-w-4xl">
        <Breadcrumb
          items={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
          className="mb-6"
        />

        <div className="glass-tray mb-8">
          <div className="glass-card-strong p-6 sm:p-10">
            <header className="mb-8 pb-6 border-b border-[#0d1220]/10">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-[0.7rem] font-bold px-2.5 py-1 rounded-full bg-[#0071e3]/11 text-[#0058b3]">
                  {post.category}
                </span>
                <span className="text-[0.74rem] text-[#606d85] inline-flex items-center gap-1.5 font-semibold tabular-nums">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <h1 className="text-[clamp(1.8rem,3.6vw,2.75rem)] font-extrabold text-[#0d1220] tracking-[-0.038em] leading-[1.08] mb-4">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-[0.78rem] font-semibold text-[#606d85]">
                <span className="inline-flex items-center gap-1.5 text-[#0d1220]">
                  <User className="w-3.5 h-3.5 text-[#0071e3]" aria-hidden="true" />
                  <span>{post.author}</span>
                </span>
                <span>&bull;</span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{post.publishedDate}</span>
                </span>
              </div>
            </header>

            <div className="prose-readable space-y-5 text-[0.95rem] text-[#374157] leading-[1.68]">
              {post.content.split("\n\n").map((block, idx) => {
                const trimmed = block.trim();
                if (!trimmed) return null;

                if (trimmed.startsWith("### ")) {
                  return (
                    <h2
                      key={idx}
                      className="text-[1.45rem] font-extrabold tracking-[-0.03em] text-[#0d1220] pt-4"
                    >
                      {trimmed.replace("### ", "")}
                    </h2>
                  );
                }

                if (trimmed.startsWith("#### ")) {
                  return (
                    <h3
                      key={idx}
                      className="text-[1.15rem] font-extrabold text-[#0d1220] pt-2"
                    >
                      {trimmed.replace("#### ", "")}
                    </h3>
                  );
                }

                if (trimmed.startsWith("- ")) {
                  const items = trimmed.split("\n").filter((line) => line.startsWith("- "));
                  return (
                    <ul key={idx} className="space-y-2 pl-5 list-disc text-[0.9rem] text-[#374157]">
                      {items.map((item, i) => (
                        <li key={i}>{item.replace("- ", "")}</li>
                      ))}
                    </ul>
                  );
                }

                if (/^\d+\.\s/.test(trimmed)) {
                  const items = trimmed.split("\n").filter((line) => /^\d+\.\s/.test(line));
                  return (
                    <ol key={idx} className="space-y-2 pl-5 list-decimal text-[0.9rem] text-[#374157]">
                      {items.map((item, i) => (
                        <li key={i}>{item.replace(/^\d+\.\s/, "")}</li>
                      ))}
                    </ol>
                  );
                }

                return (
                  <p key={idx} className="prose-justify">
                    {trimmed}
                  </p>
                );
              })}
            </div>
          </div>
        </div>

        <div className="glass-tray mb-8">
          <div className="glass-card-opaque p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <span className="lg-kicker mb-1">Direct Consultation</span>
              <h2 className="text-[1.35rem] font-extrabold text-[#0d1220] tracking-[-0.03em] mb-1.5">
                Have questions about your business?
              </h2>
              <p className="text-[0.86rem] text-[#374157] max-w-md leading-[1.56]">
                Chat directly with founder Aryan. We can evaluate your current website or Google Maps listing at no charge.
              </p>
            </div>

            <WhatsAppCTA
              size="lg"
              variant="accent"
              label="Discuss on WhatsApp"
              message={`Hi Aryan, I read your article "${post.title}" and want some advice for my business.`}
              className="shrink-0"
            />
          </div>
        </div>

        <Link
          href="/blog"
          className="lg-tap inline-flex items-center gap-1.5 glass-pill-white px-4 min-h-[40px] text-[0.8rem] font-semibold text-[#0d1220]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to All Articles</span>
        </Link>
      </div>
    </article>
  );
}
