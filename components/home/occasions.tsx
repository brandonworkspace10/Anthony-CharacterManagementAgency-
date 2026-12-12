"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { actsFor, occasions } from "@/lib/acts";
import { Container, Eyebrow } from "../ui";
import { Reveal, SplitHeading } from "../motion";

export function Occasions() {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setProgress(max > 0 ? t.scrollLeft / max : 0);
    setAtStart(t.scrollLeft <= 4);
    setAtEnd(t.scrollLeft >= max - 4);
  }, []);

  useEffect(() => {
    sync();
    const ro = new ResizeObserver(sync);
    if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, [sync]);

  /** Moves the row by one card (plus the gap) in either direction. */
  const step = (dir: 1 | -1) => {
    const t = track.current;
    const card = t?.firstElementChild as HTMLElement | null;
    if (!t || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="occasions" className="relative bg-cream py-24 text-ink sm:py-28">
      <div>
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

        <div className="relative mt-10">
          {/* Side arrows, centred on the card photos so the gold reads against the image. */}
          <ArrowButton
            dir={-1}
            hidden={atStart}
            onClick={() => step(-1)}
            className="left-2 sm:left-4 lg:left-[max(0.75rem,calc((100vw-1320px)/2))]"
          />
          <ArrowButton dir={1} hidden={atEnd} onClick={() => step(1)} className="right-2 sm:right-4 lg:right-6" />
          <div
            ref={track}
            onScroll={sync}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-4 sm:scroll-px-8 [scrollbar-width:none] sm:px-8 lg:scroll-pl-[max(2rem,calc((100vw-1320px)/2+2rem))] lg:pl-[max(2rem,calc((100vw-1320px)/2+2rem))] lg:pr-8 [&::-webkit-scrollbar]:hidden"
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
                      style={{ objectPosition: o.image.pos }}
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
          </div>
        </div>

        <Container className="mt-8">
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-ink/10" aria-hidden>
            <div
              className="h-full origin-left bg-ink transition-transform duration-200 ease-out"
              style={{ transform: `scaleX(${Math.max(0.12, progress)})` }}
            />
          </div>
        </Container>
      </div>
    </section>
  );
}

function ArrowButton({
  dir,
  hidden,
  onClick,
  className,
}: {
  dir: 1 | -1;
  hidden: boolean;
  onClick: () => void;
  className: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={hidden}
      aria-label={dir === 1 ? "Next occasions" : "Previous occasions"}
      className={
        "absolute top-[calc(82vw*0.3125)] z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-2 border-gold bg-ink/20 text-gold backdrop-blur-[3px] transition-all duration-300 [filter:drop-shadow(0_2px_6px_rgba(0,0,0,0.45))] hover:scale-110 hover:bg-gold hover:text-ink active:scale-95 disabled:pointer-events-none disabled:opacity-0 sm:top-[125px] sm:h-12 sm:w-12 lg:top-[112px] lg:h-14 lg:w-14 " +
        className
      }
    >
      <svg viewBox="0 0 20 20" className={"h-5 w-5 lg:h-6 lg:w-6 " + (dir === -1 ? "rotate-180" : "")} fill="none" aria-hidden>
        <path d="M4 10h12m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
