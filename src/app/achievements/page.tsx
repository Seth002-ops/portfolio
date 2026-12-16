import Image from "next/image";
import { CheckCircle2, Rocket, ShieldCheck, Trophy } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const milestones = [
  {
    title: "Live deployed platform",
    text: "MentalCare Connect frontend is live on Vercel and returned HTTP 200 on 15 December 2026.",
    metric: "HTTP 200",
  },
  {
    title: "81 API endpoints",
    text: "Wrote 81 route handlers across auth, users, therapists, bookings, payments, mood, reviews, notifications, admin, rage rooms, AI and security.",
    metric: "81",
  },
  {
    title: "40+ React components",
    text: "Built a React 18 frontend with about 16,600 lines and three role-based dashboards.",
    metric: "~16.6k LOC",
  },
  {
    title: "M-Pesa payment flow",
    text: "Implemented STK Push through Fortpesa with 4 Cloud Functions, idempotency keys and a 6-state payment model.",
    metric: "4 functions",
  },
  {
    title: "Multi-tenant security rules",
    text: "Wrote 15 Firestore security-rule blocks for tenant isolation, owner and cashier roles, owner-PIN approvals and function-only payment writes.",
    metric: "15 blocks",
  },
  {
    title: "Nightly reconciliation worker",
    text: "Built a Cloudflare Worker on a cron trigger that compares paid M-Pesa payments with saved sales, shop by shop.",
    metric: "00:15 daily",
  },
  {
    title: "Flutter POS application",
    text: "Built a 38-file Flutter app (about 7,500 lines of Dart) for multi-branch sales, stock, shifts, expenses and reports.",
    metric: "~7,500 LOC",
  },
  {
    title: "Redis security layer",
    text: "Added per-IP request counting, temporary IP blocks, security event records and a 180 request/minute global limit.",
    metric: "180 req/min",
  },
];

export default function AchievementsPage() {
  return (
    <div className="container-page py-16">
      <SectionHeading
        eyebrow="Achievements"
        title="Verified milestones"
        description="Only results you can check in the repositories or in your browser. No awards or competitions are listed because none were found on GitHub."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {milestones.map((m, i) => (
          <Reveal key={m.title} delay={i * 0.04}>
            <div className="card card-hover h-full p-5">
              <p className="text-2xl font-semibold text-emerald-300">{m.metric}</p>
              <h3 className="mt-2 text-sm font-semibold text-white">{m.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{m.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <section className="mt-14">
        <SectionHeading eyebrow="Certifications" title="Verified certificate" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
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

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        <Reveal>
          <div className="card h-full p-6">
            <Rocket size={20} className="text-emerald-400" />
            <h3 className="mt-3 text-base font-semibold text-white">What is shipped</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li className="flex gap-2"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400" /> MentalCare Connect: live frontend on Vercel</li>
              <li className="flex gap-2"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400" /> DukaHub: built and tested locally, not yet published</li>
              <li className="flex gap-2"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400" /> Smash &amp; Heal: code complete, not deployed</li>
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="card h-full p-6">
            <ShieldCheck size={20} className="text-emerald-400" />
            <h3 className="mt-3 text-base font-semibold text-white">What is not claimed</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500" /> No live M-Pesa transactions yet (Fortpesa onboarding pending)</li>
              <li className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500" /> No verified user numbers</li>
              <li className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500" /> No work experience, awards, leadership roles or volunteer work listed</li>
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="card h-full p-6">
            <Trophy size={20} className="text-emerald-400" />
            <h3 className="mt-3 text-base font-semibold text-white">Add yours here</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              If you have real awards, hackathons, scholarships, leader roles or certificates, add them with a date and a proof
              link. Until then, this page stays honest with verified milestones only.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
