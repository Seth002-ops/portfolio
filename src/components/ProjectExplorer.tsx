"use client";

import { useMemo, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Search, X } from "lucide-react";
import { projectCategories, projects, allTech, type Project } from "@/data/projects";

function Modal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const Section = ({ title, items }: { title: string; items: string[] }) => (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">{title}</h4>
      <ul className="mt-2 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-[#0a0f14] p-6 shadow-2xl sm:rounded-3xl sm:p-8"
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-slate-400">{project.period} · {project.status}</p>
            <h3 className="mt-1 text-2xl font-semibold text-white">{project.title}</h3>
            <p className="mt-1 text-sm text-slate-400">{project.subtitle}</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-slate-300 hover:bg-white/10">
            <X size={16} />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-primary !py-2 !text-xs">
              <ExternalLink size={14} /> Live demo
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn-ghost !py-2 !text-xs">
              <Github size={14} /> View code
            </a>
          )}
          {project.note && <span className="self-center text-[11px] text-amber-300/80">{project.note}</span>}
        </div>

        <div className="mt-7 space-y-6">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">Overview</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.overview}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">Problem</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.problem}</p>
            </div>
            <Section title="Solution" items={project.solution} />
          </div>
          <Section title="Architecture" items={project.architecture} />
          <Section title="Challenges" items={project.challenges} />
          <Section title="Lessons learned" items={project.lessons} />
          <Section title="Impact" items={project.impact} />
          <Section title="Future improvements" items={project.future} />
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">Screenshots to include</h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.screenshots.map((s) => (
                <span key={s} className="rounded-lg border border-dashed border-white/15 px-2.5 py-1.5 text-[11px] text-slate-400">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [tech, setTech] = useState("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)) ||
        p.categories.some((c) => c.toLowerCase().includes(q));
      const matchC = category === "All" || p.categories.includes(category);
      const matchT = tech === "All" || p.tech.includes(tech);
      return matchQ && matchC && matchT;
    });
  }, [query, category, tech]);

  return (
    <div>
      <div className="card p-5">
        <div className="relative">
          <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, tech or keywords..."
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400/50 focus:outline-none"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {projectCategories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3.5 py-1.5 text-xs transition ${
                category === c
                  ? "bg-emerald-400 font-medium text-slate-950"
                  : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[11px] uppercase tracking-wider text-slate-500">Tech</span>
          <select
            value={tech}
            onChange={(e) => setTech(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#0a0f14] px-3 py-1.5 text-xs text-slate-200 focus:border-emerald-400/50 focus:outline-none"
          >
            <option value="All">All technologies</option>
            {allTech.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <span className="ml-auto text-xs text-slate-500">{filtered.length} of {projects.length} projects</span>
        </div>
      </div>

      <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.article
              layout
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="card card-hover flex flex-col p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">{p.period}</p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-0.5 text-sm text-slate-400">{p.subtitle}</p>
                </div>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: p.accent }} />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{p.overview}</p>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {p.highlights.map((h) => (
                  <div key={h.label} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-2.5 text-center">
                    <p className="text-sm font-semibold text-white">{h.value}</p>
                    <p className="mt-0.5 text-[10px] text-slate-500">{h.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.slice(0, 5).map((t) => (
                  <span key={t} className="chip !py-0.5 !text-[11px]">{t}</span>
                ))}
                {p.tech.length > 5 && <span className="chip !py-0.5 !text-[11px]">+{p.tech.length - 5}</span>}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                <button onClick={() => setActive(p)} className="btn-primary !py-2 !text-xs">
                  Read case study <ArrowUpRight size={14} />
                </button>
                {p.demoUrl && (
                  <a href={p.demoUrl} target="_blank" rel="noreferrer" className="btn-ghost !py-2 !text-xs">
                    <ExternalLink size={14} /> Live
                  </a>
                )}
                {p.repoUrl && (
                  <a href={p.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white">
                    <Github size={14} /> Code
                  </a>
                )}
              </div>
              {p.note && <p className="mt-3 text-[11px] text-amber-300/80">{p.note}</p>}
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="card mt-8 p-10 text-center text-sm text-slate-400">
          No projects match these filters. Clear the search or pick another category.
        </div>
      )}

      <AnimatePresence>{active && <Modal project={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </div>
  );
}
