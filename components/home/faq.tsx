"use client";

import { useId, useState } from "react";
import { faqs as siteFaqs } from "@/lib/faq";
import { site } from "@/lib/site";
import { Container, Eyebrow } from "../ui";
import { Reveal, SplitHeading } from "../motion";

export function Faq({
  items = siteFaqs,
  eyebrow = "Questions, answered",
  heading = "Good to *know.*",
}: {
  items?: { q: string; a: string }[];
  eyebrow?: string;
  heading?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <section id="faq" className="relative py-28 sm:py-36">
      <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading
            text={heading}
            className="mt-5 font-display text-[clamp(40px,5vw,68px)] font-extrabold leading-[0.98] tracking-[-0.045em]"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-sm text-[16.5px] leading-relaxed text-mist">
              Still wondering about something? Call or text{" "}
              <a
                href={site.phoneHref}
                className="font-semibold text-cream underline decoration-gold/50 underline-offset-4 hover:text-gold"
              >
                {site.phone}
              </a>{" "}
              and talk to the people who actually book your performer.
            </p>
          </Reveal>
        </div>

        <div className="border-t border-line">
          {items.map((f, i) => {
            const isOpen = open === i;
            const panel = `${base}-p${i}`;
            return (
              <Reveal key={f.q} delay={i * 0.04} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span
                      className={
                        "font-display text-[19px] font-semibold leading-snug tracking-[-0.02em] transition-colors sm:text-[21px] " +
                        (isOpen ? "text-gold" : "text-cream group-hover:text-gold")
                      }
                    >
                      {f.q}
                    </span>
                    <span
                      className={
                        "relative grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[var(--ease-out-expo)] " +
                        (isOpen ? "rotate-45 border-gold bg-gold text-ink" : "border-white/15 text-cream")
                      }
                      aria-hidden
                    >
                      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M8 3v10M3 8h10" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>
                {/* Answers stay in the DOM when collapsed so search engines and AI answer tools can read them. */}
                <div
                  id={panel}
                  role="region"
                  aria-hidden={!isOpen}
                  className={
                    "grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] " +
                    (isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")
                  }
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="max-w-2xl pb-7 pr-14 text-[16px] leading-relaxed text-mist">{f.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
