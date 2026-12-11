"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { ButtonLink, Container, Eyebrow } from "../ui";
import { Reveal, SplitHeading } from "../motion";

const steps = [
  {
    n: "01",
    title: "Tell us who you need",
    text: "One Santa, a Spider-Man and two face painters, or a full cast of characters — tell us what you're picturing, plus the date and location. Takes about two minutes, or just call.",
  },
  {
    n: "02",
    title: "We line up every performer",
    text: "We confirm availability for every character you asked for and send one all-in quote — any travel fee included up front.",
  },
  {
    n: "03",
    title: "Enjoy the show",
    text: "Your performers arrive ready, in character and on time. You get to be a guest at your own party.",
  },
];

export function Steps() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  return (
    <section id="how" className="relative py-28 sm:py-36">
      <Container className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
          </Reveal>
          <SplitHeading
            text="Booked in minutes. *Remembered for years.*"
            className="mt-5 font-display text-[clamp(38px,5vw,68px)] font-extrabold leading-[0.98] tracking-[-0.045em] text-balance"
          />
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-md text-[17px] leading-relaxed text-mist">
              No marketplace to sift through and no chasing ten different performers. However many characters you
              need, it&apos;s one call, one point of contact and one quote.
            </p>
            <div className="mt-9">
              <ButtonLink href="/book">Start your quote</ButtonLink>
            </div>
          </Reveal>
        </div>

        <ol ref={ref} className="relative">
          <div aria-hidden className="absolute bottom-6 left-[27px] top-6 w-px bg-line">
            <motion.div style={{ scaleY: progress }} className="h-full w-full origin-top bg-gradient-to-b from-gold to-ruby" />
          </div>
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.08} className="relative flex gap-7 pb-16 last:pb-0">
              <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/15 bg-ink font-display text-[15px] font-bold text-gold">
                {s.n}
              </span>
              <div className="pt-2.5">
                <h3 className="font-display text-[clamp(24px,2.6vw,34px)] font-bold leading-tight tracking-[-0.035em]">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-lg text-[16.5px] leading-relaxed text-mist">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
