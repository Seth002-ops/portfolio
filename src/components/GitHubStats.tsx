"use client";

import { useEffect, useMemo, useState } from "react";
import { GitBranch, Star, Users, BookOpen, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";

type GHUser = {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  html_url: string;
};

type GHRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  homepage: string | null;
  languages_url: string;
};

type GHEvent = {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
};

const LANG_COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Dart: "#00B4AB",
  HTML: "#e34c26",
  CSS: "#563d7c",
  TypeScript: "#3178c6",
  Kotlin: "#A97BFF",
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return months === 1 ? "1 month ago" : `${months} months ago`;
}

export default function GitHubStats() {
  const [user, setUser] = useState<GHUser | null>(null);
  const [repos, setRepos] = useState<GHRepo[]>([]);
  const [events, setEvents] = useState<GHEvent[]>([]);
  const [langs, setLangs] = useState<{ name: string; bytes: number }[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const headers = { Accept: "application/vnd.github+json" };
        const [u, r, e] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.githubUser}`, { headers }),
          fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`, { headers }),
          fetch(`https://api.github.com/users/${profile.githubUser}/events/public?per_page=20`, { headers }),
        ]);
        if (!u.ok || !r.ok) throw new Error("GitHub API error");
        const userData: GHUser = await u.json();
        const repoData: GHRepo[] = await r.json();
        const eventData: GHEvent[] = e.ok ? await e.json() : [];
        if (!alive) return;

        const totals: Record<string, number> = {};
        const top = repoData.filter((repo) => !repo.fork).slice(0, 6);
        const langResults = await Promise.all(
          top.map((repo) => fetch(repo.languages_url, { headers }).then((res) => (res.ok ? res.json() : {})).catch(() => ({}) as Record<string, number>))
        );
        langResults.forEach((res: Record<string, number>) => {
          Object.entries(res).forEach(([name, bytes]) => {
            totals[name] = (totals[name] || 0) + bytes;
          });
        });
        if (!alive) return;

        setUser(userData);
        setRepos(repoData);
        setEvents(eventData);
        setLangs(Object.entries(totals).map(([name, bytes]) => ({ name, bytes })).sort((a, b) => b.bytes - a.bytes));
        setState("ready");
      } catch {
        if (alive) setState("error");
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, []);

  const totalBytes = useMemo(() => langs.reduce((sum, l) => sum + l.bytes, 0) || 1, [langs]);
  const publicRepos = repos.filter((r) => !r.fork);

  return (
    <div className="space-y-6">
      {state === "loading" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="card h-24 animate-pulse bg-white/[0.02]" />
          ))}
        </div>
      )}

      {state === "error" && (
        <div className="card p-6 text-sm text-slate-400">
          GitHub data could not be loaded right now (rate limit or network). View the profile directly at{" "}
          <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="link">
            github.com/{profile.githubUser}
          </a>
          .
        </div>
      )}

      {state === "ready" && user && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: BookOpen, label: "Public repositories", value: user.public_repos },
              { icon: Users, label: "Followers", value: user.followers },
              { icon: GitBranch, label: "Main projects built", value: 5 },
              { icon: Star, label: "Account since", value: new Date(user.created_at).getFullYear() },
            ].map((s) => (
              <div key={s.label} className="card card-hover p-5">
                <s.icon size={18} className="text-emerald-400" />
                <p className="mt-3 text-2xl font-semibold text-white">{s.value}</p>
                <p className="mt-1 text-xs text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-5">
            <div className="card p-6 lg:col-span-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-white">Contribution graph</p>
                <span className="chip">Live from GitHub</span>
              </div>
              <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                {/* GitHub chart image service; no token needed */}
                <img
                  src={`https://ghchart.rshah.org/10B981/${profile.githubUser}`}
                  alt={`GitHub contribution graph for ${profile.githubUser}`}
                  className="h-auto w-full"
                  loading="lazy"
                />
              </div>
              <a href={user.html_url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-white">
                View full profile <ExternalLink size={12} />
              </a>
            </div>

            <div className="card p-6 lg:col-span-2">
              <p className="text-sm font-semibold text-white">Top languages</p>
              <div className="mt-5 space-y-4">
                {langs.slice(0, 6).map((l) => {
                  const pct = Math.round((l.bytes / totalBytes) * 100);
                  return (
                    <div key={l.name}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 text-slate-300">
                          <span className="h-2.5 w-2.5 rounded-full" style={{ background: LANG_COLORS[l.name] || "#94a3b8" }} />
                          {l.name}
                        </span>
                        <span className="text-slate-500">{pct}%</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: LANG_COLORS[l.name] || "#94a3b8" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card p-6">
              <p className="text-sm font-semibold text-white">Public repositories</p>
              <ul className="mt-4 space-y-3">
                {publicRepos.map((repo) => (
                  <li key={repo.id} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <a href={repo.html_url} target="_blank" rel="noreferrer" className="font-mono text-sm font-medium text-emerald-300 hover:underline">
                        {repo.name}
                      </a>
                      <span className="text-[11px] text-slate-500">pushed {timeAgo(repo.pushed_at)}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{repo.description || "No description yet."}</p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full" style={{ background: LANG_COLORS[repo.language] || "#94a3b8" }} />
                          {repo.language}
                        </span>
                      )}
                      <span>★ {repo.stargazers_count}</span>
                      {repo.homepage && (
                        <a href={repo.homepage} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
                          Live demo
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6">
              <p className="text-sm font-semibold text-white">Recent public activity</p>
              {events.length === 0 ? (
                <p className="mt-4 text-xs text-slate-400">No recent public events.</p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {events.slice(0, 7).map((ev) => (
                    <li key={ev.id} className="flex items-start gap-3 text-xs">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <div className="min-w-0 flex-1">
                        <p className="text-slate-300">
                          <span className="font-medium text-white">{ev.type.replace("Event", "")}</span>{" "}
                          <a href={`https://github.com/${ev.repo.name}`} target="_blank" rel="noreferrer" className="font-mono text-emerald-300 hover:underline">
                            {ev.repo.name.split("/")[1]}
                          </a>
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">{timeAgo(ev.created_at)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
