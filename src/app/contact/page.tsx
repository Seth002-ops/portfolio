import { Download, ExternalLink, Github, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/data/profile";

export default function ContactPage() {
  const linkedinReady = !profile.linkedinUrl.startsWith("[");
  const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${encodeURIComponent(
    "Software engineering opportunity"
  )}`;

  return (
    <div className="container-page py-16">
      <SectionHeading
        eyebrow="Contact"
        title="Let's talk about internships and junior roles"
        description="I reply fastest by email. Include the role, location and start date, and I will send my CV and a short intro."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="min-w-0 space-y-4">
          <Reveal>
            <TiltCard>
              <div className="card relative overflow-hidden p-2.5 shadow-[0_30px_80px_-35px_rgba(0,0,0,0.95)]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                  <Image
                    src={profile.photoContact}
                    alt={profile.name}
                    fill
                    sizes="(max-width: 640px) 90vw, 480px"
                    className="object-cover object-[50%_22%]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 pt-12">
                    <p className="text-sm font-semibold text-white">Let&apos;s work together</p>
                    <p className="text-[11px] text-slate-300">{profile.location} · Open to internships and junior roles</p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal>
            <a href={gmailCompose} target="_blank" rel="noreferrer" className="card card-hover flex items-center gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300"><Mail size={18} /></span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-wider text-slate-500">Email</p>
                <p className="truncate text-sm text-slate-200">{profile.email}</p>
              </div>
              <ExternalLink size={14} className="text-slate-500" />
            </a>
          </Reveal>

          <Reveal delay={0.04}>
            <a href={profile.whatsappUrl} target="_blank" rel="noreferrer" className="card card-hover flex items-center gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300"><MessageCircle size={18} /></span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-wider text-slate-500">WhatsApp</p>
                <p className="truncate text-sm text-slate-200">{profile.phone}</p>
              </div>
              <ExternalLink size={14} className="text-slate-500" />
            </a>
          </Reveal>

          <Reveal delay={0.08}>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="card card-hover flex items-center gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300"><Github size={18} /></span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-wider text-slate-500">GitHub</p>
                <p className="truncate text-sm text-slate-200">github.com/{profile.githubUser}</p>
              </div>
              <ExternalLink size={14} className="text-slate-500" />
            </a>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="card flex items-center gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300"><Linkedin size={18} /></span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-wider text-slate-500">LinkedIn</p>
                {linkedinReady ? (
                  <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="block truncate text-sm text-emerald-300 hover:underline">{profile.linkedinUrl}</a>
                ) : (
                  <p className="text-sm text-slate-400">Add your LinkedIn URL in the data file</p>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="card grid gap-4 p-5 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-emerald-300" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">Location</p>
                  <p className="text-sm text-slate-200">{profile.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-emerald-300" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">Phone</p>
                  <p className="text-sm text-slate-200">{profile.phone}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="card p-5">
              <p className="text-[11px] uppercase tracking-wider text-slate-500">Documents</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a href="/CV.pdf" target="_blank" rel="noreferrer" className="btn-primary !py-2 !text-xs">
                  <Download size={14} /> Download CV
                </a>
                <a href="/Resume.pdf" target="_blank" rel="noreferrer" className="btn-ghost !py-2 !text-xs">
                  <Download size={14} /> One-page resume
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
