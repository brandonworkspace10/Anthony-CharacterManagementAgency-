"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { actsFor, occasions } from "@/lib/acts";
import { Container, Eyebrow } from "../ui";
import { Reveal, SplitHeading } from "../motion";

export function Occasions() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      // Scroll-driven sideways motion only for a large screen with a mouse/trackpad. Phones and
      // tablets (any touch-first device, even wide ones) get a normal left/right swipe instead.
      const desktop = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;
      const d = track.current.scrollWidth - window.innerWidth + 64;
      setDistance(desktop ? Math.max(0, d) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0.05, 0.95], ["0%", "100%"]);

  return (
    <section
      id="occasions"
      ref={section}
      className="relative bg-cream text-ink"
      style={{ height: distance ? `calc(100vh + ${distance}px)` : undefined }}
    >
      <div className={distance ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-10" : "py-24"}>
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Reveal>
                <Eyebrow className="!text-ruby">Browse by occasion</Eyebrow>
              </Reveal>
              <SplitHeading
                text="Whatever you're celebrating, *we've got the act.*"
                className="mt-5 max-w-4xl font-display text-[clamp(36px,4.4vw,62px)] font-extrabold leading-[0.98] tracking-[-0.045em] text-balance"
              />
            </div>
            <Reveal delay={0.1}>
              <p className="max-w-sm text-[16.5px] leading-relaxed text-ink/65">
                Tell us the occasion and how many characters you need. We&apos;ll provide every performer — and
                handle the rest.
              </p>
            </Reveal>
          </div>
        </Container>

        <div className="mt-10">
          <motion.div
            ref={track}
            style={{ x: distance ? x : 0 }}
            className={
              "flex gap-5 " +
              (distance
                ? "w-max pl-[max(2rem,calc((100vw-1320px)/2+2rem))] pr-8"
                : "snap-x snap-mandatory scroll-px-5 overflow-x-auto overscroll-x-contain px-5 pb-4 [scrollbar-width:none] [-webkit-overflow-scrolling:touch] sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden")
            }
          >
            {occasions.map((o, i) => (
              <Reveal
                key={o.id}
                delay={i * 0.06}
                className="w-[82vw] shrink-0 snap-start sm:w-[400px] lg:w-[360px]"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_1px_0_rgba(0,0,0,0.04),0_20px_50px_-30px_rgba(0,0,0,0.35)]">
                  <Link href={`/talent?occasion=${o.id}`} className="relative block aspect-[16/10] overflow-hidden">
                    <Image
                      src={o.image.src}
                      alt={o.image.alt}
                      fill
                      sizes="420px"
                      placeholder="blur"
                      blurDataURL={o.image.blur}
                      className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-display text-[13px] font-bold text-ink backdrop-blur">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-5 pb-6">
                    <h3 className="font-display text-[22px] font-bold leading-tight tracking-[-0.03em]">{o.label}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{o.blurb}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {actsFor(o.id).map((a) => (
                        <Link
                          key={a.slug}
                          href={`/talent/${a.slug}`}
                          className="rounded-full bg-cream-2 px-3 py-1.5 text-[13px] font-medium text-ink/80 transition-colors hover:bg-ink hover:text-cream"
                        >
                          {a.short}
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={`/talent?occasion=${o.id}`}
                      className="mt-auto pt-5 text-[14.5px] font-semibold text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:decoration-ruby"
                    >
                      See acts for this occasion →
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </motion.div>
        </div>

        {distance ? (
          <Container className="mt-8">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-ink/10">
              <motion.div style={{ width: bar }} className="h-full bg-ink" />
            </div>
          </Container>
        ) : null}
      </div>
    </section>
  );
}
