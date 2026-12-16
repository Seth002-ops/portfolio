import Image from "next/image";
import { BookOpen, GraduationCap, Award, Layers } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const learning = [
  { title: "Python & FastAPI", text: "Learned by building a 5,740-line backend with 81 endpoints, JWT auth, rate limiting, caching and AI integration.", evidence: "MentalCare Connect" },
  { title: "React", text: "Learned by building 40+ components, role dashboards, routing, charts and error handling.", evidence: "MentalCare Connect" },
  { title: "Flutter & Dart", text: "Learned by building a 38-file POS app with Riverpod, Firebase and local authentication.", evidence: "DukaHub" },
  { title: "Node.js & Express", text: "Learned by building a REST API with MongoDB, JWT, validators and role-based middleware.", evidence: "Smash & Heal" },
  { title: "Cloud & payments", text: "Firebase Cloud Functions, Cloudflare Workers with cron triggers, Vercel deployment and M-Pesa STK Push.", evidence: "DukaHub, MentalCare Connect" },
];

export default function EducationPage() {
  return (
    <div className="container-page py-16">
      <SectionHeading
        eyebrow="Education"
        title="Academic background and learning evidence"
        description="Degree, university, study period and coursework."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="card p-6 sm:p-8">
            <GraduationCap size={22} className="text-emerald-400" />
            <h2 className="mt-4 text-2xl font-semibold text-white">{profile.education.degree}</h2>
            <p className="mt-1 text-sm text-slate-400">{profile.education.university}</p>
            <p className="text-sm text-slate-500">{profile.education.location}</p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between border-b border-white/[0.06] pb-3">
                <span className="text-slate-500">Start</span>
                <span className="text-slate-200">{profile.education.startYear}</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.06] pb-3">
                <span className="text-slate-500">Expected graduation</span>
                <span className="text-slate-200">{profile.education.graduation}</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.06] pb-3">
                <span className="text-slate-500">Relevant coursework</span>
                <span className="text-right text-slate-200">{profile.education.coursework}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status</span>
                <span className="text-emerald-300/90">In progress</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="card h-full p-6 sm:p-8">
            <BookOpen size={22} className="text-emerald-400" />
            <h2 className="mt-4 text-xl font-semibold text-white">How I learn</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              I learn by building complete products and fixing real problems. Each skill on this site comes from code that runs,
              not only from a course. Courses and certifications will be listed here as they are completed.
            </p>
            <div className="mt-6 rounded-xl border border-dashed border-white/15 p-4 text-xs leading-relaxed text-slate-400">
              <p className="font-medium text-slate-300">Certifications: {profile.certificates.length} verified.</p>
              <p className="mt-1">
                C++ Essentials 1 from Cisco Networking Academy is shown below. New certificates will be added here with the provider, date and credential link.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <section className="mt-16">
        <SectionHeading eyebrow="Certifications" title="Verified certificates" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {profile.certificates.map((cert) => (
            <Reveal key={cert.title}>
              <div className="card flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
                <Image
                  src={cert.badge}
                  alt={`${cert.title} badge`}
                  width={140}
                  height={140}
                  className="h-32 w-32 shrink-0 rounded-xl"
                />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">{cert.issuer}</p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{cert.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">Issued {cert.issued}</p>
                  <p className="mt-2 inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] text-emerald-300">
                    {cert.status}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="Evidence" title="What building taught me" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {learning.map((l, i) => (
            <Reveal key={l.title} delay={i * 0.05}>
              <div className="card card-hover h-full p-5">
                <div className="flex items-center gap-2">
                  <Layers size={15} className="text-emerald-400" />
                  <h3 className="text-sm font-semibold text-white">{l.title}</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{l.text}</p>
                <p className="mt-3 text-[11px] text-slate-500">Evidence: {l.evidence}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="card mt-12 flex items-start gap-3 p-5 text-sm text-slate-300">
        <Award size={18} className="mt-0.5 shrink-0 text-emerald-400" />
        <p>
          Honesty rule: this page does not invent schools, grades, awards or certificates. Everything in brackets must come from
          your real records.
        </p>
      </div>
    </div>
  );
}
