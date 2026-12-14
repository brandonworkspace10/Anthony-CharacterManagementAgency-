"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { occasions, type Act } from "@/lib/acts";
import { site } from "@/lib/site";
import { ButtonLink, Container, PhoneIcon } from "./ui";
import { EASE, SplitHeading } from "./motion";

export function ActHero({ act }: { act: Act }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);
  const fit = occasions.filter((o) => act.occasions.includes(o.id));

  return (
    <section ref={ref} className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-40 h-[70vh] w-[60vw] rounded-full bg-gold/[0.09] blur-[140px]"
      />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.48 }}
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[13px] text-mist"
          >
            <Link href="/talent" className="hover:text-cream">
              Talent
            </Link>
            <span>/</span>
            <span className="text-gold">{act.kicker}</span>
          </motion.nav>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.05, ease: EASE }}
            className="mt-8 text-[13px] font-semibold uppercase tracking-[0.22em] text-cream/60"
          >
            {act.name}
          </motion.h1>
          <SplitHeading
            as="p"
            immediate
            delay={0.07}
            text={act.headline}
            className="mt-4 font-display text-[clamp(44px,6.6vw,96px)] font-extrabold leading-[0.95] tracking-[-0.05em] text-balance"
          />
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.28, ease: EASE }}
            className="mt-7 max-w-xl text-[17.5px] leading-relaxed text-mist"
          >
            {act.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.35, ease: EASE }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <ButtonLink href={`/book?act=${act.slug}`}>Check availability</ButtonLink>
            <ButtonLink href={site.phoneHref} variant="ghost" arrow={false}>
              <span className="inline-flex items-center gap-2">
                <PhoneIcon /> {site.phone}
              </span>
            </ButtonLink>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-2"
          >
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.2em] text-mist/80">Book it as</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {act.formats.map((f) => (
                  <span key={f} className="rounded-full border border-white/12 px-3 py-1 text-[13px] text-cream/85">
                    {f}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.2em] text-mist/80">Perfect for</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {fit.map((o) => (
                  <Link
                    key={o.id}
                    href={`/talent?occasion=${o.id}`}
                    className="rounded-full bg-white/[0.06] px-3 py-1 text-[13px] text-cream/85 transition-colors hover:bg-gold hover:text-ink"
                  >
                    {o.label}
                  </Link>
                ))}
              </dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          initial={{ clipPath: "inset(12% 12% 12% 12% round 32px)", opacity: 0 }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1 }}
          transition={{ duration: 0.84, delay: 0.1, ease: EASE }}
          className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-[32px] ring-1 ring-white/10"
        >
          <motion.div style={{ y, opacity: fade }} className="absolute -inset-y-[6%] inset-x-0">
            <motion.div
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.08, delay: 0.1, ease: EASE }}
              className="relative h-full w-full"
            >
              <Image
                src={act.hero.src}
                style={{ objectPosition: act.hero.pos }}
                alt={act.hero.alt}
                fill
                priority
                sizes="(min-width: 1024px) 520px, 92vw"
                placeholder="blur"
                blurDataURL={act.hero.blur}
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

export function MobileBookBar({ act }: { act: Act }) {
  const { scrollY } = useScroll();
  const [nearEnd, setNearEnd] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    setNearEnd(y + window.innerHeight > document.documentElement.scrollHeight - 1100);
  });
  return (
    <motion.div
      initial={{ y: 120 }}
      animate={{ y: nearEnd ? 120 : 0 }}
      transition={{ duration: 0.36, delay: nearEnd ? 0 : 0.4, ease: EASE }}
      className="fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full border border-white/12 bg-ink/85 p-2 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.9)] backdrop-blur-xl lg:hidden"
    >
      <a
        href={site.phoneHref}
        aria-label={`Call ${site.phone}`}
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 text-cream"
      >
        <PhoneIcon className="h-5 w-5" />
      </a>
      <Link
        href={`/book?act=${act.slug}`}
        className="flex flex-1 items-center justify-center rounded-full bg-gold text-[15px] font-semibold text-ink"
      >
        Check {act.short} availability →
      </Link>
    </motion.div>
  );
}
