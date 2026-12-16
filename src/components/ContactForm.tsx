"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { profile } from "@/data/profile";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function subjectText() {
    return encodeURIComponent(`Portfolio enquiry from ${name || "a visitor"}`);
  }

  function bodyText() {
    return encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  }

  function gmailUrl() {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subjectText()}&body=${bodyText()}`;
  }

  function mailtoUrl() {
    return `mailto:${profile.email}?subject=${subjectText()}&body=${bodyText()}`;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (honeypot.trim()) {
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
      setHoneypot("");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio enquiry from ${name || "a visitor"}`,
          _template: "table",
          _honey: honeypot,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || String(data.success) !== "true") {
        setErrorMessage(data?.message || "The form could not send now.");
        setStatus("error");
        return;
      }
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
      setHoneypot("");
    } catch {
      setErrorMessage("The form could not send now.");
      setStatus("error");
    }
  }

  const input =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400/50 focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-8">
      <h3 className="text-lg font-semibold text-white">Send a message</h3>
      <p className="mt-1 text-xs text-slate-400">
        This form sends your message straight to my inbox. No data is stored on this site.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs text-slate-400">Your name</label>
          <input id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" className={input} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs text-slate-400">Your email</label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@company.com" className={input} />
        </div>
      </div>

      <input
        type="text"
        name="_honey"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="mt-4">
        <label htmlFor="message" className="mb-1.5 block text-xs text-slate-400">Message</label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the role, project or question..."
          className={`${input} resize-none`}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
          <Send size={15} /> {status === "sending" ? "Sending..." : "Send message"}
        </button>
        <a href={gmailUrl()} target="_blank" rel="noreferrer" className="text-xs text-emerald-300 hover:underline">
          Open in Gmail
        </a>
        <a href={mailtoUrl()} className="text-xs text-slate-400 hover:text-white">
          Use email app
        </a>
      </div>

      {status === "sent" && (
        <p className="mt-4 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-xs text-emerald-200">
          Message sent. I will reply by email soon.
        </p>
      )}

      {status === "error" && (
        <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/10 px-4 py-3 text-xs text-amber-200">
          {/activation/i.test(errorMessage)
            ? "This form needs a one-time activation. Please use Open in Gmail or email me directly."
            : errorMessage || "The form could not send now."}{" "}
          You can also email me at {profile.email}.
        </p>
      )}
    </form>
  );
}
