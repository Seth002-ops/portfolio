"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skillGroups, skillNotes } from "@/data/skills";

const LEVEL_LABEL = ["", "Learning", "Basic", "Working", "Strong", "Strong+"];

export default function SkillsExplorer() {
  const [activeId, setActiveId] = useState(skillGroups[0].id);
  const active = skillGroups.find((g) => g.id === activeId) || skillGroups[0];
  const totalSkills = skillGroups.reduce((sum, g) => sum + g.skills.length, 0);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <p className="text-2xl font-semibold text-white">{totalSkills}</p>
          <p className="mt-1 text-xs text-slate-400">Skills with code evidence</p>
        </div>
        <div className="card p-5">
          <p className="text-2xl font-semibold text-white">{skillGroups.length}</p>
          <p className="mt-1 text-xs text-slate-400">Skill groups</p>
        </div>
        <div className="card p-5">
          <p className="text-2xl font-semibold text-white">3</p>
          <p className="mt-1 text-xs text-slate-400">Projects as evidence source</p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {skillGroups.map((g) => (
          <button
            key={g.id}
            onClick={() => setActiveId(g.id)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              activeId === g.id
                ? "bg-emerald-400 font-medium text-slate-950"
                : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {g.label}
            <span className={`ml-2 text-[11px] ${activeId === g.id ? "text-slate-800" : "text-slate-500"}`}>{g.skills.length}</span>
          </button>
        ))}
      </div>

      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mt-6"
      >
        <p className="text-sm text-slate-400">{active.blurb}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {active.skills.map((s, i) => (
            <div key={s.name} className="card p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">{s.name}</h3>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {s.since.startsWith("2026") || s.since.startsWith("2024")
                      ? `Used since ${s.since}`
                      : `Since: ${s.since}`}
                  </p>
                </div>
                <span className="chip !py-0.5 !text-[11px]">{LEVEL_LABEL[s.level] || "Working"}</span>
              </div>

              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${(s.level / 5) * 100}%` }}
                  transition={{ duration: 0.7, delay: i * 0.05, ease: "easeOut" }}
                />
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-300">{s.evidence}</p>
              <p className="mt-3 font-mono text-[10px] text-slate-500">source: {s.source}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <p className="mt-8 text-xs leading-relaxed text-slate-500">{skillNotes}</p>
    </div>
  );
}
