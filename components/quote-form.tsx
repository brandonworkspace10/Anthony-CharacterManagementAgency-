"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import { acts, occasions } from "@/lib/acts";
import { leadToText, mailLink, smsLink, submitLead, type QuoteLead } from "@/lib/lead";
import { site } from "@/lib/site";
import { useLenis } from "./smooth-scroll";
import { EASE } from "./motion";
import { PhoneIcon } from "./ui";

const COUNTS = ["1", "2", "3–5", "6–10", "10+", "Not sure"];
const GUESTS = ["Under 25", "25–50", "50–100", "100–250", "250+"];
const CONTACT = ["Call", "Text", "Email"];
const STEPS = ["The act", "The event", "Your details"];

type Status = "idle" | "sending" | "sent" | "fallback";

export function QuoteFormFromUrl() {
  const params = useSearchParams();
  const pre = params.get("act");
  const act = acts.find((a) => a.slug === pre);
  return <QuoteForm key={pre ?? "none"} initialActs={act ? [act.name] : []} />;
}

export function QuoteForm({ initialActs = [] }: { initialActs?: string[] }) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [company, setCompany] = useState("");
  const lenis = useLenis();
  const [lead, setLead] = useState<QuoteLead>({
    kind: "quote",
    acts: initialActs,
    count: "",
    occasion: "",
    date: "",
    city: "",
    state: "",
    guests: "",
    name: "",
    email: "",
    phone: "",
    contact: "Call",
    notes: "",
  });

  const set = <K extends keyof QuoteLead>(k: K, v: QuoteLead[K]) => {
    setError("");
    setLead((l) => ({ ...l, [k]: v }));
  };

  const toTop = () => {
    const el = document.getElementById("quote");
    if (el && el.getBoundingClientRect().top < 0) lenis?.scrollTo(el, { offset: -110 });
  };

  const validate = (s: number) => {
    if (s === 1 && !lead.city.trim() && !lead.state) {
      return "Add your city or state so we can check performer availability.";
    }
    if (s === 2) {
      if (!lead.name.trim()) return "Please add your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return "Please add a valid email so we can send your quote.";
      if ((lead.contact === "Call" || lead.contact === "Text") && lead.phone.replace(/\D/g, "").length < 10)
        return "Please add a phone number so we can reach you.";
    }
    return "";
  };

  const next = async () => {
    const msg = validate(step);
    if (msg) return setError(msg);
    if (step < 2) {
      setDir(1);
      setStep(step + 1);
      toTop();
      return;
    }
    setStatus("sending");
    const result = await submitLead({ ...lead, company });
    setStatus(result);
    toTop();
  };

  const back = () => {
    setError("");
    setDir(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  if (status === "sent" || status === "fallback") {
    return <Done lead={lead} sent={status === "sent"} />;
  }

  return (
    <div id="quote" className="relative rounded-[32px] border border-line bg-ink-2 p-5 sm:p-9">
      {/* progress */}
      <div className="flex items-center gap-3">
        {STEPS.map((label, i) => (
          <div key={label} className="flex-1">
            <div className="h-[3px] overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gold"
                initial={false}
                animate={{ width: i <= step ? "100%" : "0%" }}
                transition={{ duration: 0.7, ease: EASE }}
              />
            </div>
            <p className={"mt-2.5 text-[12.5px] font-medium " + (i <= step ? "text-cream" : "text-mist/70")}>
              <span className="text-gold">0{i + 1}</span> {label}
            </p>
          </div>
        ))}
      </div>

      <div className="relative mt-9 overflow-hidden">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -50 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {step === 0 ? (
              <Step title="Who do you want at your event?" hint="Choose as many as you like — or let us recommend.">
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  {acts.map((a) => {
                    const on = lead.acts.includes(a.name);
                    return (
                      <button
                        key={a.slug}
                        type="button"
                        aria-pressed={on}
                        onClick={() =>
                          set("acts", on ? lead.acts.filter((x) => x !== a.name) : [...lead.acts, a.name])
                        }
                        className={
                          "group relative overflow-hidden rounded-[20px] text-left ring-1 transition-all duration-300 " +
                          (on ? "ring-2 ring-gold" : "ring-white/10 hover:ring-white/30")
                        }
                      >
                        <div className="relative aspect-[4/3]">
                          <Image
                            src={a.card.src}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 260px, 45vw"
                            placeholder="blur"
                            blurDataURL={a.card.blur}
                            className={
                              "object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105 " +
                              (on ? "" : "opacity-80")
                            }
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                        </div>
                        <span className="absolute inset-x-0 bottom-0 p-3.5 font-display text-[15.5px] font-bold leading-tight text-cream sm:text-[17px]">
                          {a.short}
                        </span>
                        <span
                          className={
                            "absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full text-[13px] font-bold transition-all duration-300 " +
                            (on ? "scale-100 bg-gold text-ink" : "scale-90 border border-white/40 bg-ink/40 text-transparent")
                          }
                          aria-hidden
                        >
                          ✓
                        </span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => set("acts", [])}
                  className={
                    "mt-4 text-[14.5px] underline underline-offset-4 transition-colors " +
                    (lead.acts.length === 0 ? "text-gold decoration-gold/60" : "text-mist decoration-white/20 hover:text-cream")
                  }
                >
                  {lead.acts.length === 0 ? "✓ Not sure yet — recommend something for me" : "Not sure yet? Clear and let us recommend"}
                </button>
                <Field label="How many performers?" group>
                  <Chips options={COUNTS} value={lead.count} onChange={(v) => set("count", v)} />
                </Field>
              </Step>
            ) : null}

            {step === 1 ? (
              <Step title="Tell us about the event" hint="Approximate is fine — we'll confirm the details together.">
                <Field label="Occasion" group>
                  <Chips
                    options={occasions.map((o) => o.label)}
                    value={lead.occasion}
                    onChange={(v) => set("occasion", v)}
                  />
                </Field>
                <div className="grid gap-5 sm:grid-cols-3">
                  <Field label="Event date">
                    <input type="date" value={lead.date} onChange={(e) => set("date", e.target.value)} className={input} />
                  </Field>
                  <Field label="City / town">
                    <input
                      value={lead.city}
                      onChange={(e) => set("city", e.target.value)}
                      placeholder="e.g. Freehold"
                      autoComplete="address-level2"
                      className={input}
                    />
                  </Field>
                  <Field label="State">
                    <select value={lead.state} onChange={(e) => set("state", e.target.value)} className={input + " cursor-pointer"}>
                      <option value="">Select…</option>
                      {site.states.map(([abbr, name]) => (
                        <option key={abbr} value={abbr}>
                          {name}
                        </option>
                      ))}
                      <option value="Other">Somewhere else</option>
                    </select>
                  </Field>
                </div>
                <Field label="Expected guests" group>
                  <Chips options={GUESTS} value={lead.guests} onChange={(v) => set("guests", v)} />
                </Field>
              </Step>
            ) : null}

            {step === 2 ? (
              <Step title="Where should we send your quote?" hint="We only use this to reply about your event.">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Your name *">
                    <input value={lead.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" className={input} />
                  </Field>
                  <Field label="Phone">
                    <input
                      type="tel"
                      value={lead.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      autoComplete="tel"
                      placeholder="(555) 555-5555"
                      className={input}
                    />
                  </Field>
                  <Field label="Email *">
                    <input
                      type="email"
                      value={lead.email}
                      onChange={(e) => set("email", e.target.value)}
                      autoComplete="email"
                      className={input}
                    />
                  </Field>
                  <Field label="Best way to reach you" group>
                    <Chips options={CONTACT} value={lead.contact} onChange={(v) => set("contact", v)} />
                  </Field>
                </div>
                <Field label="Anything else we should know?">
                  <textarea
                    value={lead.notes}
                    onChange={(e) => set("notes", e.target.value)}
                    rows={4}
                    placeholder="Start time, how long you'd like the performer, the birthday kid's name, venue details…"
                    className={input + " resize-none"}
                  />
                </Field>
                <label className="absolute -left-[9999px]" aria-hidden>
                  Company
                  <input tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
                </label>
              </Step>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {error ? (
          <motion.p
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-5 overflow-hidden text-[14.5px] text-ruby"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>

      <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
        <button
          type="button"
          onClick={back}
          className={"text-[15px] font-medium text-mist transition-opacity hover:text-cream " + (step === 0 ? "invisible" : "")}
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={next}
          disabled={status === "sending"}
          className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-[15.5px] font-semibold text-ink transition-colors hover:bg-gold-2 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : step < 2 ? "Continue" : "Request my free quote"}
          <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1">→</span>
        </button>
      </div>
    </div>
  );
}

const input =
  "w-full rounded-2xl border border-white/12 bg-ink px-4 py-3.5 text-[16px] text-cream placeholder:text-mist/50 outline-none transition-[border-color,box-shadow] duration-300 focus:border-gold/70 focus:shadow-[0_0_0_4px_rgba(245,185,66,0.12)]";

function Step({ title, hint, children }: { title: string; hint: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-[clamp(26px,3vw,36px)] font-bold leading-tight tracking-[-0.035em]">{title}</h2>
      <p className="mt-2 text-[15px] text-mist">{hint}</p>
      <div className="mt-7 grid gap-6">{children}</div>
    </div>
  );
}

function Field({ label, children, group = false }: { label: string; children: ReactNode; group?: boolean }) {
  const cap = <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-cream/70">{label}</span>;
  if (group) {
    return (
      <div role="group" aria-label={label} className="grid gap-2.5">
        {cap}
        {children}
      </div>
    );
  }
  return (
    <label className="grid gap-2.5">
      {cap}
      {children}
    </label>
  );
}

function Chips({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value === o;
        return (
          <button
            key={o}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? "" : o)}
            className={
              "rounded-full px-4 py-2.5 text-[14px] font-medium transition-all duration-300 " +
              (on ? "bg-gold text-ink" : "text-cream/80 ring-1 ring-inset ring-white/12 hover:ring-white/30")
            }
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

function Done({ lead, sent }: { lead: QuoteLead; sent: boolean }) {
  const text = leadToText(lead);
  return (
    <motion.div
      id="quote"
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="relative overflow-hidden rounded-[32px] border border-gold/30 bg-ink-2 p-8 sm:p-12"
    >
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/20 blur-[90px]" />
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 }}
        className="grid h-16 w-16 place-items-center rounded-full bg-gold text-[28px] text-ink"
      >
        {sent ? "✓" : "✦"}
      </motion.div>
      {sent ? (
        <>
          <h2 className="mt-7 font-display text-[clamp(32px,4vw,48px)] font-extrabold leading-[1] tracking-[-0.045em]">
            You&apos;re on our list, {lead.name.split(" ")[0]}.
          </h2>
          <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-mist">
            We&apos;ve got your request and we&apos;re checking performer availability now. Expect a{" "}
            {lead.contact === "Email" ? "reply by email" : lead.contact === "Text" ? "text" : "call"} with your quote
            soon. Can&apos;t wait? Call{" "}
            <a href={site.phoneHref} className="font-semibold text-cream underline decoration-gold/50 underline-offset-4">
              {site.phone}
            </a>
            .
          </p>
        </>
      ) : (
        <>
          <h2 className="mt-7 font-display text-[clamp(32px,4vw,48px)] font-extrabold leading-[1] tracking-[-0.045em]">
            One last tap to send it.
          </h2>
          <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-mist">
            Your details are ready to go — choose how you&apos;d like to send them and we&apos;ll get back to you with
            availability and a quote.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={smsLink(text)}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-[15.5px] font-semibold text-ink hover:bg-gold-2"
            >
              Send by text →
            </a>
            <a
              href={mailLink("Entertainment Booking Inquiry", text)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-[15.5px] font-semibold text-cream hover:bg-white/5"
            >
              Send by email
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-[15.5px] font-semibold text-cream hover:bg-white/5"
            >
              <PhoneIcon /> Call {site.phone}
            </a>
          </div>
        </>
      )}
    </motion.div>
  );
}
