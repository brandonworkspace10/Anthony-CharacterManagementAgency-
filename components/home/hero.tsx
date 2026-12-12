"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { heroWall, occasions } from "@/lib/acts";
import { site } from "@/lib/site";
import { ButtonLink, Container, PhoneIcon } from "../ui";
import { EASE, MorphHeadline } from "../motion";

/** Whole headline sentences the hero cycles through: [lead, gold ending]. */
const HEADLINES: [string, string][] = [
  ["Book the act they'll talk about", "for years."],
  ["Bring the characters kids love", "to the party."],
  ["Give your guests a moment", "to remember."],
  ["One call brings the whole cast", "to your door."],
];

/** Wall fades out past the hairlines; band edges come from --t / --b, fade length from --f. */
const BAND_MASK = `linear-gradient(to bottom,
  transparent calc(var(--t) - var(--f)),
  rgb(0 0 0 / 0.1) calc(var(--t) - var(--f) * 0.62),
  rgb(0 0 0 / 0.42) calc(var(--t) - var(--f) * 0.28),
  #000 var(--t), #000 var(--b),
  rgb(0 0 0 / 0.42) calc(var(--b) + var(--f) * 0.28),
  rgb(0 0 0 / 0.1) calc(var(--b) + var(--f) * 0.62),
  transparent calc(var(--b) + var(--f)))`;

/**
 * On desktop, pins the wall's hairlines to the headline on screen: top line at the top of the first
 * line's letters, bottom line on the last line's baseline. Positions are written as CSS variables on
 * the wall; when a morph lands on a sentence with a different line count, the band glides to match.
 */
function useHeadlineBand() {
  const headRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const head = headRef.current;
    const wall = wallRef.current;
    if (!head || !wall) return;
    const ctx = document.createElement("canvas").getContext("2d");
    const mq = window.matchMedia("(min-width: 1024px)");

    // Baseline (and letter top) of one glyph, from its laid-out box plus the font's own metrics.
    const glyph = (el: Element, sample: string) => {
      const cs = getComputedStyle(el);
      ctx!.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const m = ctx!.measureText(sample);
      const r = el.getBoundingClientRect();
      const baseline =
        r.top +
        (r.height - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 +
        m.fontBoundingBoxAscent;
      return { baseline, top: baseline - m.actualBoundingBoxAscent };
    };

    const measure = () => {
      raf = 0;
      if (!mq.matches || !ctx) {
        wall.style.removeProperty("--t");
        wall.style.removeProperty("--b");
        return;
      }
      // The sentence on screen: whichever morph layer is more opaque.
      const layers = [
        ...head.querySelectorAll<HTMLElement>("h1 > .grid > span"),
      ];
      const shown = layers.reduce<HTMLElement | null>(
        (best, l) =>
          !best ||
          Number(l.style.opacity || 0) > Number(best.style.opacity || 0)
            ? l
            : best,
        null,
      );
      const words = shown?.querySelectorAll(":scope > span");
      const first = words?.[0]?.firstElementChild;
      const last = words?.[words.length - 1]?.lastElementChild;
      if (!first || !last) return;
      const w = wall.getBoundingClientRect();
      const t = `${(glyph(first, "Bdhkl").top - w.top).toFixed(1)}px`;
      const b = `${(glyph(last, "x").baseline - w.top).toFixed(1)}px`;
      if (wall.style.getPropertyValue("--t") !== t)
        wall.style.setProperty("--t", t);
      if (wall.style.getPropertyValue("--b") !== b)
        wall.style.setProperty("--b", b);
    };

    let raf = 0;
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    // Turn on gliding only after the first placement, so the lines don't slide in on page load.
    const ready = requestAnimationFrame(() =>
      wall.setAttribute("data-band-ready", ""),
    );
    const ro = new ResizeObserver(schedule);
    ro.observe(head);
    ro.observe(wall);
    // Morphs swap which layer is visible by changing its inline opacity.
    const mo = new MutationObserver(schedule);
    head
      .querySelectorAll("h1 > .grid > span")
      .forEach((l) => mo.observe(l, { attributeFilter: ["style"] }));
    mq.addEventListener("change", schedule);
    document.fonts?.ready.then(schedule);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(ready);
      ro.disconnect();
      mo.disconnect();
      mq.removeEventListener("change", schedule);
    };
  }, []);

  return { headRef, wallRef };
}

export function Hero() {
  const router = useRouter();
  const { headRef, wallRef } = useHeadlineBand();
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

          <div ref={headRef} className="mt-7">
            <MorphHeadline
              sentences={HEADLINES}
              className="font-display text-[clamp(44px,7.4vw,104px)] font-extrabold leading-[0.95] tracking-[-0.045em] text-balance"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.38, ease: EASE }}
            className="mt-7 max-w-[540px] text-[17px] leading-relaxed text-mist sm:text-[18.5px]"
          >
            Need one character or a whole cast? Just call — we&apos;ll provide
            as many performers as your event needs and handle every detail from
            first call to final bow.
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
                    <option
                      key={o.id}
                      value={o.id}
                      className="bg-ink text-cream"
                    >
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
                  <path
                    d="M3 4.5l3 3 3-3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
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
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 font-semibold text-cream hover:text-gold"
            >
              <PhoneIcon /> Prefer to talk? {site.phone}
            </a>
            <ButtonLink
              href="/talent"
              variant="ghost"
              className="!px-0 !py-0 !border-0 hover:!bg-transparent text-mist hover:text-cream"
            >
              Browse all talent
            </ButtonLink>
          </motion.div>
        </div>

        {/* Photo wall: framed by two hairlines, fading out beyond them */}
        <div
          ref={wallRef}
          className="hero-band relative h-[460px] [--b:calc(100%-56px)] [--f:44px] [--t:56px] sm:h-[560px] lg:h-[calc(100svh-120px)] lg:max-h-[820px] lg:[--f:84px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.96, delay: 0.15, ease: EASE }}
            style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1400 }}
            className="pause-on-hover relative mx-auto h-full max-w-[400px] lg:max-w-[440px]"
          >
            <div
              className="grid h-full grid-cols-3 gap-2.5 overflow-hidden sm:gap-3"
              style={{ maskImage: BAND_MASK, WebkitMaskImage: BAND_MASK }}
            >
              {heroWall.map((col, ci) => (
                <div
                  key={ci}
                  className={"relative " + (ci === 1 ? "-mt-16" : "")}
                >
                  <div
                    className="animate-marquee-y flex flex-col gap-2.5 will-change-transform sm:gap-3"
                    style={{
                      animationDuration: `${[46, 58, 52][ci]}s`,
                      animationDirection: ci === 1 ? "reverse" : "normal",
                    }}
                  >
                    {[...col, ...col].map((im, i) => (
                      <div
                        key={i}
                        className="relative aspect-[3/4] overflow-hidden rounded-[16px] bg-ink-3 ring-1 ring-white/10"
                      >
                        <Image
                          src={im.src}
                          style={{ objectPosition: im.pos }}
                          alt={i < col.length ? im.alt : ""}
                          aria-hidden={i >= col.length}
                          fill
                          sizes="(min-width: 1024px) 150px, 140px"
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
          {[0, 1].map((i) => (
            <motion.div
              key={i}
              aria-hidden
              initial={{ opacity: 0, scaleX: 0.4 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
              className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
              style={{ top: i === 0 ? "var(--t)" : "var(--b)" }}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
