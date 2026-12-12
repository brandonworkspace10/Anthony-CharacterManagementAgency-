"use client";

import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { getAct, img } from "@/lib/acts";
import { ButtonLink, Container, Eyebrow } from "../ui";
import { Reveal, SplitHeading } from "../motion";

const mj = getAct("michael-jackson-tribute")!;
const portrait = img("mj", 13, "Michael Jackson tribute artist in a black sequin jacket and fedora striking a Billie Jean pose");

export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const yCard = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);
  const rot = useTransform(scrollYProgress, [0, 1], [6, -4]);

  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 -z-0 h-[60vh] w-[60vw] -translate-x-1/2 rounded-full bg-gold/[0.07] blur-[140px]" />
      <Container className="relative grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div ref={ref} className="relative mx-auto w-full max-w-[540px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] ring-1 ring-white/10">
            <motion.div style={{ y: yImg }} className="absolute -inset-y-[10%] inset-x-0">
              <Image
                src={portrait.src}
                style={{ objectPosition: portrait.pos }}
                alt={portrait.alt}
                fill
                sizes="(min-width: 1024px) 540px, 90vw"
                placeholder="blur"
                blurDataURL={portrait.blur}
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <p className="absolute bottom-6 left-6 font-serif text-[26px] italic text-cream">Every era. Every move.</p>
          </div>

          <motion.div
            style={{ y: yCard, rotate: rot }}
            className="absolute -bottom-10 -right-4 w-[38%] sm:-right-10 lg:-right-16"
          >
            <LoopVideo />
          </motion.div>
        </div>

        <div>
          <Reveal>
            <Eyebrow>Featured act</Eyebrow>
          </Reveal>
          <SplitHeading
            text="The King of Pop, *live* in your room."
            className="mt-5 font-display text-[clamp(40px,5.6vw,76px)] font-extrabold leading-[0.98] tracking-[-0.045em] text-balance"
          />
          <Reveal delay={0.07}>
            <p className="mt-7 max-w-xl text-[17.5px] leading-relaxed text-mist">{mj.intro}</p>
          </Reveal>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-line sm:grid-cols-3">
            {mj.highlights.map((h, i) => (
              <Reveal as="li" key={h.title} delay={0.05 + i * 0.08} className="bg-ink p-6">
                <p className="font-display text-[17px] font-bold leading-tight tracking-[-0.02em]">{h.title}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-mist">{h.text}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={`/book?act=${mj.slug}`}>Check MJ availability</ButtonLink>
            <ButtonLink href={`/talent/${mj.slug}`} variant="ghost">
              Watch {mj.videos.length} performance videos
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function LoopVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: "200px" });
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView) {
      if (v.preload === "none") v.preload = "auto";
      v.play().catch(() => {});
    } else v.pause();
  }, [inView]);
  return (
    <div className="relative overflow-hidden rounded-[22px] bg-ink-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/15">
      <video
        ref={ref}
        src="/media/video/mj-thriller-dinner.mp4"
        poster="/media/video/mj-thriller-dinner.jpg"
        muted
        loop
        playsInline
        preload="none"
        aria-label="Michael Jackson tribute performance clip"
        className="aspect-[9/16] w-full object-cover"
      />
      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-cream backdrop-blur">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ruby" /> On stage
      </span>
    </div>
  );
}
