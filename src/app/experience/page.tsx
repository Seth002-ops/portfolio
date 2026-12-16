import Link from "next/link";
import { ArrowRight, Briefcase, Code2, Server, ShieldCheck, Wrench } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const roles = [
  {
    title: "Solo Developer - DukaHub (ShopPOS)",
    period: "Nov 2026 - Present",
    type: "Project experience",
    summary:
      "Designing and building a Flutter and Firebase point-of-sale app for multi-branch retail shops, including M-Pesa STK Push payments, Firestore security rules and a nightly reconciliation worker.",
    bullets: [
      "Built 38 Dart files (~7,500 lines): sales, inventory, shifts, reports, expenses and activity log.",
      "Wrote 4 Firebase Cloud Functions (stkPush, stkStatus, fortpesaWebhook, unsavedPayments) with idempotency keys and a 6-state payment model.",
      "Wrote 15 Firestore security-rule blocks for tenant isolation, owner/cashier roles, owner-PIN approvals and function-only payment writes.",
      "Added a Cloudflare Worker with a nightly cron trigger to reconcile M-Pesa payments with saved sales, shop by shop.",
    ],
    tech: ["Flutter", "Dart", "Riverpod", "Firebase", "Cloud Functions", "Cloudflare Workers", "Fortpesa"],
  },
  {
    title: "Solo Developer - MentalCare Connect (Mecac)",
    period: "Jul 2026 - Dec 2026",
    type: "Project experience",
    summary:
      "Built and deployed a multi-role mental health platform: React frontend on Vercel and a FastAPI backend with PostgreSQL and Redis.",
    bullets: [
      "Built 81 API endpoints and more than 40 React components for client, therapist and admin dashboards.",
      "Added JWT auth, bcrypt hashing, slowapi rate limits, Redis-based IP blocking, Redis caching with invalidation and WebSocket chat.",
      "Integrated an OpenAI-compatible API (Groq) for support chat, mood insights, SOAP note drafting and therapist recommendation.",
      "Wrote an incident response runbook and security.txt; deployed the frontend to Vercel.",
    ],
    tech: ["React", "FastAPI", "PostgreSQL", "Redis", "WebSockets", "Groq", "Vercel"],
  },
  {
    title: "Solo Developer - Smash & Heal",
    period: "Apr 2026",
    type: "Project experience",
    summary:
      "Built a mental awareness booking website with an Express and MongoDB REST API and a responsive multi-page frontend.",
    bullets: [
      "Built an Express REST API with Mongoose models for users, bookings and resources.",
      "Added JWT auth, bcrypt password hashing, role-based middleware, express-validator and Helmet.",
      "Wrote 11 markdown documents: setup, API reference, testing, deployment and frontend integration guides.",
    ],
    tech: ["Node.js", "Express", "MongoDB", "Mongoose", "HTML", "CSS", "JavaScript"],
  },
];

const activities = [
  { icon: Code2, title: "Frontend", text: "React and Flutter interfaces, role-based dashboards, charts, responsive layouts and simple UI for non-technical users." },
  { icon: Server, title: "Backend", text: "REST APIs with FastAPI and Express, WebSockets, Firebase Cloud Functions, Cloudflare Workers and database models." },
  { icon: ShieldCheck, title: "Security", text: "JWT and role checks, Firestore rules, rate limiting, IP blocking, input sanitization, webhook verification and idempotency." },
  { icon: Wrench, title: "Shipping", text: "Vercel, Firebase and Cloudflare deployments, Git history, READMEs, runbooks and setup scripts." },
];

export default function ExperiencePage() {
  return (
    <div className="container-page py-16">
      <SectionHeading
        eyebrow="Experience"
        title="Hands-on project experience"
        description="I do not list employment or internships here until they are real. This page shows the work I actually did in each project."
      />

      <div className="card mt-8 flex items-start gap-3 border-amber-400/20 bg-amber-400/[0.04] p-5 text-sm text-amber-100/90">
        <Briefcase size={18} className="mt-0.5 shrink-0 text-amber-300" />
        <p>
          No paid employment or internship is listed yet. If you add one, put it at the top of this page in the same format.
          The entries below are self-directed project work.
        </p>
      </div>

      <div className="mt-10 space-y-6">
        {roles.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.06}>
            <article className="card p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-white">{r.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{r.period}</p>
                </div>
                <span className="chip">{r.type}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{r.summary}</p>
              <ul className="mt-4 space-y-2">
                {r.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {r.tech.map((t) => (
                  <span key={t} className="chip !py-0.5 !text-[11px]">{t}</span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <section className="mt-20">
        <SectionHeading eyebrow="Scope" title="What I cover in a project" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <div className="card card-hover h-full p-5">
                <a.icon size={18} className="text-emerald-400" />
                <h3 className="mt-3 text-sm font-semibold text-white">{a.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="mt-14 flex flex-wrap gap-3">
        <Link href="/projects" className="btn-primary">
          See the case studies <ArrowRight size={16} />
        </Link>
        <Link href="/contact" className="btn-ghost">Contact me</Link>
      </div>
    </div>
  );
}
