import Link from "next/link";
import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/about", label: "About" },
      { href: "/projects", label: "Projects" },
      { href: "/experience", label: "Experience" },
      { href: "/skills", label: "Skills" },
    ],
  },
  {
    title: "More",
    links: [
      { href: "/education", label: "Education" },
      { href: "/achievements", label: "Achievements" },
      { href: "/blog", label: "Blog" },
      { href: "/gallery", label: "Gallery" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/[0.06]">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            {profile.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.avatar} alt={profile.name} className="h-8 w-8 rounded-lg object-cover ring-1 ring-emerald-400/40" />
            ) : (
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-400 text-sm font-bold text-slate-950">
                {profile.monogram}
              </span>
            )}
            <span className="font-semibold text-white">{profile.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">{profile.shortBio}</p>
          <div className="mt-5 flex items-center gap-3">
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:border-emerald-400/40 hover:text-white">
              <Github size={16} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:border-emerald-400/40 hover:text-white">
              <Mail size={16} />
            </a>
            <a href={profile.whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:border-emerald-400/40 hover:text-white">
              <MessageCircle size={16} />
            </a>
            <a
              href={profile.linkedinUrl.startsWith("[") ? "#" : profile.linkedinUrl}
              aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:border-emerald-400/40 hover:text-white"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="eyebrow">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-slate-400 transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All facts come from real project evidence.</p>
          <p>Built with Next.js, TypeScript, Tailwind CSS and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
