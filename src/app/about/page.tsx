import Link from "next/link";
import { ArrowRight, Hammer, MessageSquare, ShieldCheck, Target } from "lucide-react";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const icons = { Hammer, ShieldCheck, MessageSquare, Target } as const;

export default function AboutPage() {
  return (
    <div className="container-page py-16">
      <SectionHeading
        eyebrow="About"
        title="My story, in short"
        description="A software engineering student who learns by building complete products for real needs."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal delay={0.05}>
          <TiltCard className="mx-auto w-full max-w-md">
            <div className="card relative overflow-hidden p-2.5 shadow-[0_30px_80px_-35px_rgba(0,0,0,0.95)]">
              <div className="relative overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.photoAbout} alt={profile.name} className="aspect-[4/5] w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 pt-16">
                  <p className="text-sm font-semibold text-white">{profile.name}</p>
                  <p className="text-[11px] text-slate-300">{profile.location} · Open to work</p>
                </div>
              </div>
            </div>
          </TiltCard>
          <div className="mt-4 flex justify-center">
            <Link href="/gallery" className="btn-ghost !py-2 !text-xs">
              View 3D portrait gallery <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>

        <div className="space-y-5">
          {profile.about.map((para, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className="text-base leading-relaxed text-slate-300">{para}</p>
            </Reveal>
          ))}

          <Reveal delay={0.1}>
            <div className="card space-y-4 p-6">
              <p className="eyebrow">Quick facts</p>
              {[
                ["Location", profile.location],
                ["Focus", "Full stack, Flutter, payments, security"],
                ["Languages", "Python, JavaScript, Dart, SQL"],
                ["Currently", "Open to internships and graduate roles"],
                ["GitHub", "@" + profile.githubUser],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-white/[0.06] pb-3 last:border-0 last:pb-0">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">{k}</p>
                  <p className="mt-0.5 text-sm text-slate-200">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* TIMELINE */}
      <section className="mt-20">
        <SectionHeading eyebrow="Career journey" title="Timeline" description="From the first repository to deployed apps." />
        <div className="relative mt-10 ml-2 border-l border-white/10 pl-8">
          {profile.timeline.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="relative pb-9 last:pb-0">
                <span className="absolute -left-[41px] top-1.5 grid h-4 w-4 place-items-center rounded-full border border-emerald-400/40 bg-[#05070a]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-emerald-300">{item.date}</span>
                  <span className="chip !py-0.5 !text-[10px]">{item.tag}</span>
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-400">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PERSONALITY */}
      <section className="mt-20">
        <SectionHeading eyebrow="How I work" title="Personality highlights" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profile.personality.map((p, i) => {
            const Icon = icons[p.icon as keyof typeof icons] || Target;
            return (
              <Reveal key={p.title} delay={i * 0.05}>
                <div className="card card-hover h-full p-5">
                  <Icon size={18} className="text-emerald-400" />
                  <h3 className="mt-3 text-sm font-semibold text-white">{p.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{p.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* GOALS */}
      <section className="mt-20 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="card h-full p-6 sm:p-8">
            <p className="eyebrow">Career goals</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">What I&apos;m working toward</h2>
            <ul className="mt-5 space-y-3">
              {profile.goals.map((g) => (
                <li key={g} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="card h-full p-6 sm:p-8">
            <p className="eyebrow">Academic background</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{profile.education.degree}</h2>
            <p className="mt-1 text-sm text-slate-400">{profile.education.university} · {profile.education.location}</p>
            <p className="mt-4 text-sm text-slate-400">
              {profile.education.startYear} - Expected {profile.education.graduation}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">Relevant coursework: {profile.education.coursework}</p>
            <p className="mt-6 text-xs text-slate-500">
              All projects shown are self-directed work.
            </p>
            <Link href="/education" className="btn-ghost mt-5 !py-2 !text-xs">
              More on education <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
