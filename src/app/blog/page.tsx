import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { posts } from "@/data/blog";

export default function BlogPage() {
  return (
    <div className="container-page py-16">
      <SectionHeading
        eyebrow="Blog"
        title="Notes from building real projects"
        description="Short, practical write-ups about payments, security and reliability lessons from my own code."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
            <Link href={`/blog/${p.slug}`} className="group block h-full">
              <article className="card card-hover flex h-full flex-col p-6">
                <div className="flex items-center gap-3 text-[11px] text-slate-500">
                  <span>{new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                  <span className="inline-flex items-center gap-1"><Clock size={11} /> {p.readTime}</span>
                </div>
                <h2 className="mt-3 text-lg font-semibold leading-snug text-white group-hover:text-emerald-300">{p.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{p.excerpt}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="chip !py-0.5 !text-[11px]">{t}</span>
                  ))}
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
                  Read post <ArrowUpRight size={13} />
                </span>
              </article>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
