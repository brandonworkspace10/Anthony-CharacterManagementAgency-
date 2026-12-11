"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { leadToText, mailLink, smsLink, submitLead, type PerformerLead } from "@/lib/lead";
import { EASE } from "./motion";

const input =
  "w-full rounded-2xl border border-white/12 bg-ink px-4 py-3.5 text-[16px] text-cream placeholder:text-mist/50 outline-none transition-[border-color,box-shadow] duration-300 focus:border-gold/70 focus:shadow-[0_0_0_4px_rgba(245,185,66,0.12)]";

export function JoinForm() {
  const [lead, setLead] = useState<PerformerLead>({
    kind: "performer",
    name: "",
    email: "",
    phone: "",
    act: "",
    location: "",
    links: "",
    notes: "",
  });
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");
  const set = (k: keyof PerformerLead, v: string) => setLead((l) => ({ ...l, [k]: v }));

  if (status === "sent" || status === "fallback") {
    const text = leadToText(lead);
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: EASE }}
        className="rounded-[32px] border border-gold/30 bg-ink-2 p-8 sm:p-12"
      >
        <h2 className="font-display text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1] tracking-[-0.045em]">
          {status === "sent" ? "Thanks — we'll be in touch." : "One last tap to send it."}
        </h2>
        <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-mist">
          {status === "sent"
            ? "We review every application and reach out when there's a fit for upcoming events in your area."
            : "Your application is ready — send it by text or email and we'll take a look."}
        </p>
        {status === "fallback" ? (
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={smsLink(text)} className="rounded-full bg-gold px-6 py-3.5 font-semibold text-ink hover:bg-gold-2">
              Send by text →
            </a>
            <a
              href={mailLink("Performer application", text)}
              className="rounded-full border border-white/15 px-6 py-3.5 font-semibold text-cream hover:bg-white/5"
            >
              Send by email
            </a>
          </div>
        ) : null}
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setStatus("sending");
        setStatus(await submitLead({ ...lead, company }));
      }}
      className="grid gap-5 rounded-[32px] border border-line bg-ink-2 p-6 sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name *">
          <input required value={lead.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" className={input} />
        </Field>
        <Field label="Your act *">
          <input
            required
            value={lead.act}
            onChange={(e) => set("act", e.target.value)}
            placeholder="e.g. Elvis tribute, face painter, magician"
            className={input}
          />
        </Field>
        <Field label="Email *">
          <input required type="email" value={lead.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" className={input} />
        </Field>
        <Field label="Phone">
          <input type="tel" value={lead.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" className={input} />
        </Field>
      </div>
      <Field label="Based in">
        <input
          value={lead.location}
          onChange={(e) => set("location", e.target.value)}
          placeholder="City, state — and how far you'll travel"
          className={input}
        />
      </Field>
      <Field label="Links to your work">
        <input
          value={lead.links}
          onChange={(e) => set("links", e.target.value)}
          placeholder="Instagram, YouTube, website, Facebook…"
          className={input}
        />
      </Field>
      <Field label="Tell us about your act">
        <textarea
          rows={5}
          value={lead.notes}
          onChange={(e) => set("notes", e.target.value)}
          placeholder="Experience, costumes, the events you love doing, availability…"
          className={input + " resize-none"}
        />
      </Field>
      <label className="absolute -left-[9999px]" aria-hidden>
        Company
        <input tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </label>
      <div className="flex justify-end border-t border-line pt-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-[15.5px] font-semibold text-ink transition-colors hover:bg-gold-2 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send my application"}
          <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
        </button>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2.5">
      <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-cream/70">{label}</span>
      {children}
    </label>
  );
}
