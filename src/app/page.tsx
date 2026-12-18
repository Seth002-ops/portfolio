import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, ExternalLink, Github, Mail, MapPin, MessageCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import Typewriter from "@/components/Typewriter";
import SectionHeading from "@/components/SectionHeading";
import GitHubStats from "@/components/GitHubStats";
import TiltCard from "@/components/TiltCard";
import { profile, techStack } from "@/data/profile";
import { projects } from "@/data/projects";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);
  const visibleTech = techStack.filter((t) => !t.includes("(learning)"));

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute right-0 top-40 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl animate-blob" />

        <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div>
            <Reveal>
              <span className="chip border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {profile.availability}
              </span>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-4 min-h-[2.5rem] text-xl font-medium text-slate-300 sm:text-2xl">
                <Typewriter words={profile.roles} className="text-emerald-300" />
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">{profile.pitch}</p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/projects" className="btn-primary">
                  View projects <ArrowRight size={16} />
                </Link>
                <a href="/CV.pdf" target="_blank" rel="noreferrer" className="btn-ghost">
                  <Download size={16} /> Download CV
                </a>
                <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-emerald-400/40 hover:text-white">
                  <Github size={17} />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-emerald-400/40 hover:text-white">
                  <Mail size={17} />
                </a>
                <a href={profile.whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-emerald-400/40 hover:text-white">
                  <MessageCircle size={17} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5"><MapPin size={13} /> {profile.location}</span>
                <span>5 main projects built</span>
                <span>1 live in production</span>
                <span>{profile.email}</span>
              </div>
            </Reveal>
          </div>

          {/* PORTRAIT */}
          <Reveal delay={0.2} className="relative mx-auto w-full max-w-sm">
            <TiltCard className="relative">
              <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-400/25 via-teal-500/10 to-transparent blur-2xl" />
              <div className="card relative overflow-hidden p-3 shadow-[0_30px_80px_-35px_rgba(0,0,0,0.95)]">
                <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-teal-900 via-[#0b1a20] to-slate-950">
                  {profile.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={profile.photo} alt={profile.name} className="h-full w-full object-contain" />
                  ) : (
                    <div className="relative text-center">
                      <div className="mx-auto grid h-28 w-28 place-items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-4xl font-semibold text-emerald-300">
                        {profile.monogram}
                      </div>
                      <p className="mt-4 text-sm font-medium text-white">{profile.name}</p>
                      <p className="mt-1 text-xs text-slate-400">{profile.headline}</p>
                      <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-slate-500">Photo placeholder</p>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3 py-2 backdrop-blur">
                    <span className="text-[11px] text-slate-200">{profile.location} · Open to work</span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                </div>
              </div>
            </TiltCard>

            <div className="card absolute -left-4 top-8 hidden bg-[#0a0f14]/90 px-3.5 py-2.5 sm:block">
              <p className="text-sm font-semibold text-white">81</p>
              <p className="text-[10px] text-slate-400">API endpoints built</p>
            </div>
            <div className="card absolute -right-4 bottom-16 hidden bg-[#0a0f14]/90 px-3.5 py-2.5 sm:block">
              <p className="text-sm font-semibold text-white">~7,500</p>
              <p className="text-[10px] text-slate-400">lines of Dart in DukaHub</p>
            </div>
            <div className="card absolute -bottom-4 left-10 hidden bg-[#0a0f14]/90 px-3.5 py-2.5 sm:block">
              <p className="text-sm font-semibold text-emerald-300">Live</p>
              <p className="text-[10px] text-slate-400">MentalCare on Vercel</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TECH STRIP */}
      <section className="border-y border-white/[0.06] bg-white/[0.015]">
        <div className="container-page flex flex-wrap items-center gap-x-3 gap-y-2 py-6">
          <span className="mr-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">Tech I ship with</span>
          {visibleTech.map((t) => (
            <span key={t} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-slate-300">
              {t}
            </span>
          ))}
          <span className="rounded-full border border-dashed border-white/10 px-3 py-1 text-xs text-slate-500">TypeScript · Next.js · Tailwind (learning)</span>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="container-page py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Selected work"
            title="Projects that solve real problems"
            description="Each project below is built, documented and based on real code. Every number comes from the repository."
          />
          <Link href="/projects" className="btn-ghost shrink-0">
            All projects <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <article className="card card-hover flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="chip">{p.categories[0]}</span>
                  <span className="text-[11px] text-slate-500">{p.period}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{p.subtitle}</p>
                <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-slate-300">{p.overview}</p>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  {p.highlights.map((h) => (
                    <div key={h.label} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-2 text-center">
                      <p className="text-sm font-semibold text-white">{h.value}</p>
                      <p className="mt-0.5 text-[10px] text-slate-500">{h.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 4).map((t) => (
                    <span key={t} className="chip !py-0.5 !text-[11px]">{t}</span>
                  ))}
                </div>

                <div className="mt-auto flex items-center gap-4 pt-6 text-xs">
                  <Link href="/projects" className="inline-flex items-center gap-1 font-medium text-emerald-300 hover:underline">
                    Case study <ArrowUpRight size={13} />
                  </Link>
                  {p.demoUrl && (
                    <a href={p.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-slate-400 hover:text-white">
                      <ExternalLink size={13} /> Live demo
                    </a>
                  )}
                  {p.repoUrl && (
                    <a href={p.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-slate-400 hover:text-white">
                      <Github size={13} /> Code
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GITHUB */}
      <section className="container-page py-10">
        <SectionHeading
          eyebrow="GitHub"
          title="Code, stats and activity"
          description="Live data from the public GitHub API. The contribution graph shows real work over time."
        />
        <div className="mt-10">
          <GitHubStats />
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pt-16">
        <Reveal>
          <div className="card relative overflow-hidden p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl">
                <p className="eyebrow">Let&apos;s talk</p>
                <h2 className="heading mt-2">I&apos;m ready to build and ship with your team.</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Looking for a software engineering intern or graduate developer who has already shipped real apps? Send me a message.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">
                  Contact me <ArrowRight size={16} />
                </Link>
                <a href="/Resume.pdf" target="_blank" rel="noreferrer" className="btn-ghost">
                  <Download size={16} /> One-page resume
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
