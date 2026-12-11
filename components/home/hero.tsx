"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useState } from "react";
import { heroWall, occasions } from "@/lib/acts";
import { site } from "@/lib/site";
import { ButtonLink, Container, PhoneIcon } from "../ui";
import { EASE, MorphText, SplitHeading } from "../motion";

/** The last line of the headline cycles through these, each melting into the next. */
const HEADLINE_ENDINGS = [
  "for years.",
  "with characters they love.",
  "long after the cake.",
  "in every photo.",
];

export function Hero() {
  const router = useRouter();
  const [occasion, setOccasion] = useState("birthdays");
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const rotX = useTransform(sy, [-0.5, 0.5], [4, -4]);
  const rotY = useTransform(sx, [-0.5, 0.5], [-6, 6]);

  return (
    <section
      className="relative isolate overflow-hidden pt-[76px]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      {/* stage lighting */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute -left-[20%] -top-[30%] h-[80vh] w-[70vw] rounded-full bg-gold/[0.13] blur-[120px]"
          animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-[10%] top-[10%] h-[70vh] w-[50vw] rounded-full bg-ruby/[0.12] blur-[140px]"
          animate={{ x: [0, -50, 0], y: [0, 60, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <Container className="grid min-h-[calc(100svh-76px)] items-center gap-12 pb-16 pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-10 lg:pt-0">
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.05, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-[13px] text-cream/85 backdrop-blur"
          >
            <span className="rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
              Now booking
            </span>
            Holiday &amp; 2027 dates
          </motion.p>

          <SplitHeading
            as="h1"
            immediate
            delay={0.1}
            stagger={0.04}
            text="Book the act they'll talk about"
            label="Book the act they'll talk about for years."
            suffix={
              <MorphText
                delay={0.4}
                phrases={HEADLINE_ENDINGS}
                className="font-serif font-normal italic tracking-normal"
              />
            }
            className="mt-7 font-display text-[clamp(44px,7.4vw,104px)] font-extrabold leading-[0.95] tracking-[-0.045em] text-balance"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.38, ease: EASE }}
            className="mt-7 max-w-[540px] text-[17px] leading-relaxed text-mist sm:text-[18.5px]"
          >
            Need one character or a whole cast? Just call — we&apos;ll provide as many performers as your event needs
            and handle every detail from first call to final bow.
          </motion.p>

          {/* Quick finder */}
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.45, ease: EASE }}
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/talent?occasion=${occasion}`);
            }}
            className="mt-9 flex w-full max-w-[600px] flex-col gap-2 rounded-[22px] border border-white/12 bg-white/[0.05] p-2 backdrop-blur-md sm:flex-row sm:items-center sm:rounded-full"
          >
            <label className="flex flex-1 items-center gap-3 rounded-full px-4 py-2 sm:py-0">
              <span className="whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.14em] text-mist">
                I&apos;m planning
              </span>
              <span className="relative min-w-0 flex-1">
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  aria-label="What are you planning?"
                  className="w-full cursor-pointer appearance-none bg-transparent pr-7 text-[16px] font-semibold text-cream outline-none"
                >
                  {occasions.map((o) => (
                    <option key={o.id} value={o.id} className="bg-ink text-cream">
                      {o.phrase}
                    </option>
                  ))}
                </select>
                <svg
                  viewBox="0 0 12 12"
                  className="pointer-events-none absolute right-1 top-1/2 h-3 w-3 -translate-y-1/2 text-gold"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden
                >
                  <path d="M3 4.5l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </label>
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors duration-300 hover:bg-gold-2"
            >
              Find the perfect act
              <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1">
                →
              </span>
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14.5px]"
          >
            <a href={site.phoneHref} className="inline-flex items-center gap-2 font-semibold text-cream hover:text-gold">
              <PhoneIcon /> Prefer to talk? {site.phone}
            </a>
            <ButtonLink href="/talent" variant="ghost" className="!px-0 !py-0 !border-0 hover:!bg-transparent text-mist hover:text-cream">
              Browse all talent
            </ButtonLink>
          </motion.div>
        </div>

        {/* Photo wall */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.96, delay: 0.15, ease: EASE }}
          style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1400 }}
          className="pause-on-hover relative h-[460px] sm:h-[560px] lg:h-[calc(100svh-120px)] lg:max-h-[820px]"
        >
          <div className="mask-fade-y grid h-full grid-cols-3 gap-3 overflow-hidden sm:gap-4">
            {heroWall.map((col, ci) => (
              <div key={ci} className={"relative " + (ci === 1 ? "-mt-24" : "")}>
                <div
                  className="animate-marquee-y flex flex-col gap-3 will-change-transform sm:gap-4"
                  style={{
                    animationDuration: `${[46, 58, 52][ci]}s`,
                    animationDirection: ci === 1 ? "reverse" : "normal",
                  }}
                >
                  {[...col, ...col].map((im, i) => (
                    <div
                      key={i}
                      className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-ink-3 ring-1 ring-white/10"
                    >
                      <Image
                        src={im.src}
                        alt={i < col.length ? im.alt : ""}
                        aria-hidden={i >= col.length}
                        fill
                        sizes="(min-width: 1024px) 15vw, 33vw"
                        placeholder="blur"
                        blurDataURL={im.blur}
                        priority={i < 2}
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
