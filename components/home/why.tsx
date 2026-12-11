"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { acts } from "@/lib/acts";
import { Container, Eyebrow } from "../ui";
import { EASE, Reveal, SplitHeading } from "../motion";

const photoCount = acts.reduce((n, a) => n + a.gallery.length, 0);
const videoCount = acts.reduce((n, a) => n + a.videos.length, 0);

const stats = [
  { value: acts.length, label: "Specialties under one roof" },
  { value: photoCount, label: "Real event photos — no stock" },
  { value: videoCount, label: "Performance videos to preview" },
  { value: 1, label: "Call to book your whole cast" },
];

const pillars = [
  {
    title: "Real performers, real photos",
    text: "Every photo and video here shows our talent at real events — so you know exactly the caliber you're booking.",
  },
  {
    title: "One call books it all",
    text: "An MJ show for the grown-ups and face painting for the kids? One inquiry, one point of contact, one invoice.",
  },
  {
    title: "Clear quotes, no surprises",
    text: "Your quote spells out the act, the timing and any travel fee before you commit to anything.",
  },
  {
    title: "One character or a full cast",
    text: "A single surprise visit or a dozen performers working the room — we provide as many as your event needs.",
  },
];

export function Why() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-ink-2 py-28 sm:py-36">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow>Why East Coast Entertainment</Eyebrow>
          </Reveal>
          <SplitHeading
            text="The easy part of *planning your event.*"
            className="mt-5 font-display text-[clamp(38px,5vw,68px)] font-extrabold leading-[0.98] tracking-[-0.045em] text-balance"
          />
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="bg-ink-2 p-7 sm:p-9">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <CountUp to={s.value} className="font-display text-[clamp(48px,6vw,84px)] font-extrabold leading-none tracking-[-0.05em] gold-text" />
                <p className="mt-3 text-[14.5px] leading-snug text-mist">{s.label}</p>
              </dd>
            </Reveal>
          ))}
        </dl>

        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="rounded-[24px] border border-line p-7">
              <span className="text-gold">✦</span>
              <p className="mt-4 font-display text-[20px] font-bold leading-tight tracking-[-0.025em]">{p.title}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-mist">{p.text}</p>
            </Reveal>
          ))}
        </ul>

      </Container>
    </section>
  );
}

function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.08, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref} className={className + " inline-block tabular-nums"}>
      {val}
    </span>
  );
}
