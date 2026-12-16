import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { posts } from "@/data/blog";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="container-page max-w-3xl py-16">
      <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white">
        <ArrowLeft size={14} /> All posts
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-500">
        <span>{new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
        <span className="inline-flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
      </div>

      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{post.title}</h1>
      <p className="mt-4 text-base leading-relaxed text-slate-400">{post.excerpt}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {post.tags.map((t) => (
          <span key={t} className="chip !py-0.5 !text-[11px]">{t}</span>
        ))}
      </div>

      <div className="mt-10 space-y-8 border-t border-white/[0.08] pt-8">
        {post.body.map((section, i) => (
          <section key={i}>
            {section.heading && <h2 className="text-xl font-semibold text-white">{section.heading}</h2>}
            <div className="mt-3 space-y-4">
              {section.paragraphs.map((para, j) => (
                <p key={j} className="text-base leading-relaxed text-slate-300">{para}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="card mt-12 p-6">
        <p className="text-sm font-semibold text-white">Have a question about this post?</p>
        <p className="mt-1 text-xs text-slate-400">I am happy to explain the code or the trade-offs in more detail.</p>
        <Link href="/contact" className="btn-primary mt-4 !py-2 !text-xs">Contact me</Link>
      </div>
    </article>
  );
}
