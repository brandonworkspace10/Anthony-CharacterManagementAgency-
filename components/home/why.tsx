"use client";

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { acts } from "@/lib/acts";
import { site } from "@/lib/site";
import { Container, Eyebrow } from "../ui";
import { EASE, Reveal, SplitHeading } from "../motion";

const photoCount = acts.reduce((n, a) => n + a.gallery.length, 0);
const videoCount = acts.reduce((n, a) => n + a.videos.length, 0);

const stats = [
  { value: site.states.length, label: "States served, Maine to Florida" },
  { value: acts.length, label: "Specialties under one roof" },
  { value: photoCount, label: "Real event photos — no stock" },
  { value: videoCount, label: "Performance videos to preview" },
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

        <ServiceArea />
      </Container>
    </section>
  );
}

function ServiceArea() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  return (
    <div ref={ref} className="mt-24 grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <h3 className="font-display text-[clamp(30px,3.4vw,46px)] font-extrabold leading-[1] tracking-[-0.04em]">
          From Maine <span className="font-serif font-normal italic text-gold">to</span> Florida.
        </h3>
        <p className="mt-5 max-w-md text-[16.5px] leading-relaxed text-mist">
          Our performers cover the whole East Coast, with deep roots in New Jersey and New York. Availability varies
          by performer and location — ask about your date and we&apos;ll tell you straight.
        </p>
      </div>
      <ul className="grid grid-cols-4 gap-2 sm:grid-cols-8">
        {site.states.map(([abbr, name], i) => (
          <motion.li
            key={abbr}
            title={name}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: i * 0.045, ease: EASE }}
            className="group relative flex aspect-square flex-col items-center justify-center rounded-2xl border border-line bg-ink transition-colors duration-300 hover:border-gold/50 hover:bg-gold/10"
          >
            <span className="font-display text-[22px] font-bold tracking-[-0.02em] text-cream group-hover:text-gold">{abbr}</span>
            <span className="mt-0.5 hidden px-1 text-center text-[10px] leading-tight text-mist sm:block">{name}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.8, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref} className={className + " inline-block tabular-nums"}>
      {val}
    </span>
  );
}
