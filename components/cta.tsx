"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { img, type Img } from "@/lib/acts";
import { site } from "@/lib/site";
import { ButtonLink, Container, PhoneIcon } from "./ui";
import { Reveal, SplitHeading } from "./motion";

const fan = [
  img("santa", 1, "Santa Claus with two girls by a fireplace"),
  img("mj", 7, "Michael Jackson tribute artist dancing with a young guest at a party"),
  img("spider", 1, "Spider-Man with a young boy at a party"),
];

export function Cta({
  title = "Let's make it the night *everyone remembers.*",
  act,
}: {
  title?: string;
  act?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });

  return (
    <section ref={ref} className="relative px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative isolate overflow-hidden rounded-[36px] border border-line bg-ink-2 py-24 sm:py-32">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_110%,rgba(245,185,66,0.28),transparent_55%),radial-gradient(ellipse_at_90%_0%,rgba(232,54,79,0.18),transparent_50%)]" />
        <Container className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SplitHeading
              text={title}
              className="max-w-3xl font-display text-[clamp(42px,6vw,88px)] font-extrabold leading-[0.95] tracking-[-0.05em] text-balance"
            />
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-xl text-[17.5px] leading-relaxed text-cream/75">
                Tell us the date and the occasion. We&apos;ll check availability and send a clear quote — free, with
                no obligation.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href={act ? `/book?act=${act}` : "/book"} className="!px-7 !py-4 !text-[16px]">
                  Get a free quote
                </ButtonLink>
                <ButtonLink href={site.phoneHref} variant="ghost" arrow={false} className="!px-7 !py-4 !text-[16px]">
                  <span className="inline-flex items-center gap-2">
                    <PhoneIcon /> {site.phone}
                  </span>
                </ButtonLink>
                <ButtonLink href={site.smsHref} variant="ghost" arrow={false} className="!px-7 !py-4 !text-[16px]">
                  Text us
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div aria-hidden className="relative mx-auto hidden h-[440px] w-full max-w-[460px] sm:block">
            {fan.map((im, i) => (
              <FanCard key={im.src} im={im} i={i} progress={scrollYProgress} />
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}

function FanCard({ im, i, progress }: { im: Img; i: number; progress: MotionValue<number> }) {
  const offset = i - 1; // -1, 0, 1
  const rotate = useTransform(progress, [0, 1], [0, offset * 11]);
  const x = useTransform(progress, [0, 1], ["0%", `${offset * 46}%`]);
  const y = useTransform(progress, [0, 1], [40, Math.abs(offset) * 26]);
  return (
    <motion.div
      style={{ rotate, x, y, zIndex: offset === 0 ? 3 : 1 }}
      className="absolute left-1/2 top-0 aspect-[3/4] w-[58%] -translate-x-1/2 overflow-hidden rounded-[26px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/15"
    >
      <Image src={im.src} style={{ objectPosition: im.pos }} alt="" fill sizes="280px" placeholder="blur" blurDataURL={im.blur} className="object-cover" />
    </motion.div>
  );
}
