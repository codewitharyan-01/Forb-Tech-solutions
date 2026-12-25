import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import blogsDataJson from "@/data/blogs.json";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ArrowLeft } from "lucide-react";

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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug && b.active !== false);
  if (!blog) return { title: "Not Found" };

  return {
    title: `${blog.title} | ForbTech News`,
    description: blog.excerpt,
  };
}

export default async function NewsPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug && b.active !== false);

  if (!blog) {
    notFound();
  }

  return (
    <div className="py-8 sm:py-12 relative">
      <div className="lg-container max-w-4xl">
        <Breadcrumb
          items={[{ label: "Intelligence HQ", href: "/news" }, { label: blog.title }]}
          className="mb-6"
        />

        <div className="glass-tray">
          <article className="glass-card-strong p-6 sm:p-10">
            <div className="mb-8 pb-6 border-b border-[#0d1220]/10">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[0.7rem] font-bold px-2.5 py-1 rounded-full bg-[#0071e3]/11 text-[#0058b3]">
                  {blog.category || "Technology"}
                </span>
                <span className="text-[0.74rem] font-semibold text-[#606d85] tabular-nums">
                  {new Date(blog.date).toLocaleDateString()}
                </span>
              </div>

              <h1 className="text-[clamp(1.8rem,3.5vw,2.75rem)] font-extrabold text-[#0d1220] tracking-[-0.038em] leading-[1.08] mb-3">
                {blog.title}
              </h1>
              <p className="prose-justify text-[0.95rem] text-[#374157] leading-[1.6]">
                {blog.excerpt}
              </p>
            </div>

            <div className="space-y-4 text-[0.94rem] text-[#374157] leading-[1.68]">
              <ReactMarkdown>{blog.content}</ReactMarkdown>
            </div>

            <div className="mt-8 pt-5 border-t border-[#0d1220]/10">
              <Link
                href="/news"
                className="lg-tap inline-flex items-center gap-1.5 glass-pill-white px-4 min-h-[40px] text-[0.8rem] font-semibold text-[#0d1220]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Briefings</span>
              </Link>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
