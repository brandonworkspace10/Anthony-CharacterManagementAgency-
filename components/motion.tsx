"use client";

import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { Fragment, useEffect, useId, useRef, useState, type ReactNode, type ElementType } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Fades + lifts children into view once. */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "p" | "span";
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.54, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

/**
 * Headline that reveals word-by-word from behind a mask.
 * Segments wrapped in *asterisks* render in the italic serif accent.
 */
export function SplitHeading({
  text,
  as = "h2",
  className,
  stagger = 0.035,
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  stagger?: number;
  delay?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const Tag = as;

  const tokens: { word: string; accent: boolean }[] = [];
  text.split(/(\*[^*]+\*)/g).forEach((chunk) => {
    const accent = chunk.startsWith("*") && chunk.endsWith("*");
    const clean = accent ? chunk.slice(1, -1) : chunk;
    clean
      .split(" ")
      .filter(Boolean)
      .forEach((word) => tokens.push({ word, accent }));
  });

  const show = immediate || inView;

  return (
    <Tag ref={ref} className={className} aria-label={text.replaceAll("*", "")}>
      <span aria-hidden>
        {tokens.map((t, i) => (
          <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <motion.span
              initial={reduce ? false : { y: "110%", rotate: 3 }}
              animate={show ? { y: "0%", rotate: 0 } : undefined}
              transition={{ duration: 0.63, ease: EASE, delay: delay + i * stagger }}
              className={
                "inline-block origin-bottom-left will-change-transform " +
                (t.accent ? "font-serif italic font-normal tracking-normal gold-text pr-[0.08em]" : "")
              }
            >
              {t.word}
            </motion.span>
          </span>
          {i < tokens.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}

/** Wipes an image in with a clip-path and settles its scale. */
export function ImageReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={"overflow-hidden " + (className ?? "")}
      initial={reduce ? { opacity: 0 } : { clipPath: "inset(18% 18% 18% 18% round 28px)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.78, delay, ease: EASE }}
    >
      <motion.div
        className="h-full w-full"
        initial={reduce ? false : { scale: 1.25 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.96, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.54, ease: EASE } },
};

export { EASE };

/** Solid colors sampled along the site's gold gradient, so each letter can carry its own. */
const GOLD_STOPS: [number, [number, number, number]][] = [
  [0, [255, 227, 163]],
  [0.45, [245, 185, 66]],
  [1.2, [232, 54, 79]],
];
function goldAt(t: number) {
  for (let i = 1; i < GOLD_STOPS.length; i++) {
    const [p1, c1] = GOLD_STOPS[i];
    const [p0, c0] = GOLD_STOPS[i - 1];
    if (t <= p1) {
      const k = (t - p0) / (p1 - p0);
      return `rgb(${c0.map((v, j) => Math.round(v + (c1[j] - v) * k)).join(",")})`;
    }
  }
  return "rgb(232,54,79)";
}

/** Seconds one sentence takes to morph into the next. */
const MORPH_DURATION = 1.1;
/** Peak blur in px — kept low so the morph reads sharp, the threshold supplies the melt. */
const MORPH_MAX_BLUR = 6;

/**
 * Gooey-text curve: blur only spikes at the very start/end of the morph and
 * falls to 0 fast, so the text reads sharp for most of it. Paired with a hard
 * alpha threshold, the little blur there is shows up as liquid edges, not haze.
 */
function paintLayer(el: HTMLElement, f: number) {
  if (f >= 1) {
    el.style.opacity = "1";
    el.style.filter = "";
  } else if (f <= 0) {
    el.style.opacity = "0";
    el.style.filter = "";
  } else {
    el.style.opacity = String(Math.pow(f, 0.4));
    // Colour crossfade: leaving letters dim into the dark background, arriving ones brighten into
    // their colour. The threshold filter makes alpha all-or-nothing, so brightness does the fading.
    el.style.filter = `blur(${Math.min(2 / f - 2, MORPH_MAX_BLUR).toFixed(2)}px) brightness(${Math.pow(f, 0.8).toFixed(3)})`;
  }
}

type Glyph = { ch: string; color?: string; accent: boolean };

/** Splits a [lead, ending] sentence into words of letters, colouring the ending gold. */
function toWords([lead, ending]: [string, string]) {
  const words: Glyph[][] = lead.split(" ").map((w) => [...w].map((ch) => ({ ch, accent: false })));
  const endWords = ending.split(" ");
  const total = ending.replaceAll(" ", "").length;
  let n = 0;
  for (const w of endWords) {
    words.push([...w].map((ch) => ({ ch, accent: true, color: goldAt((n++ / Math.max(1, total - 1)) * 0.95) })));
  }
  return words;
}

/**
 * A headline that cycles through whole sentences, each a lead (display font)
 * plus an ending (gold italic serif). Nothing moves: two layers share one spot
 * and the whole sentence melts into the next at once. Driven by one rAF loop; the threshold
 * filter is only applied mid-morph so resting text stays crisp. Pauses off
 * screen, cleans up after itself, and stays static for reduced motion. The
 * first sentence is already on screen at load — only the ones after it morph.
 */
export function MorphHeadline({
  sentences,
  className = "",
  hold = 6000,
}: {
  sentences: [lead: string, ending: string][];
  className?: string;
  /** Milliseconds each sentence stays on screen. */
  hold?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLSpanElement>(null);
  const layerEls = useRef<(HTMLSpanElement | null)[]>([null, null]);
  const filterId = "morph-goo-" + useId().replaceAll(":", "");
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  /** Which sentence each of the two layers is showing. */
  const [layers, setLayers] = useState<[number, number]>([0, 1 % sentences.length]);
  const run = useRef<{ active: 0 | 1; raf: number; finish: (() => void) | null }>({
    active: 0,
    raf: 0,
    finish: null,
  });

  useEffect(() => {
    const s = run.current;
    const grid = gridRef.current;
    const L = layerEls.current;
    if (!grid || !L[0] || !L[1]) return;
    if (reduce || !inView) return;

    let timer: ReturnType<typeof setTimeout> | undefined;

    const morph = (from: HTMLElement, to: HTMLElement, settle: () => void, next: () => void) => {
      paintLayer(to, 0);
      grid.style.filter = `url(#${filterId}) blur(0.35px)`;
      const t0 = performance.now();

      s.finish = () => {
        cancelAnimationFrame(s.raf);
        paintLayer(to, 1);
        paintLayer(from, 0);
        grid.style.filter = "";
        s.finish = null;
        settle();
      };

      const frame = (now: number) => {
        const t = (now - t0) / 1000;
        // Ease in-out so the melt starts and lands gently.
        const x = Math.min(1, t / MORPH_DURATION);
        const f = x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
        paintLayer(to, f);
        paintLayer(from, 1 - f);
        if (x >= 1) {
          s.finish?.();
          next();
        } else {
          s.raf = requestAnimationFrame(frame);
        }
      };
      s.raf = requestAnimationFrame(frame);
    };

    const cycle = () => {
      timer = setTimeout(() => {
        const from = s.active;
        const to = (1 - from) as 0 | 1;
        morph(
          L[from]!,
          L[to]!,
          () => {
            s.active = to;
            // The layer that just faded out quietly loads the sentence after next.
            setLayers((prev) => {
              const nextLayers = [...prev] as [number, number];
              nextLayers[from] = (prev[to] + 1) % sentences.length;
              return nextLayers;
            });
          },
          cycle,
        );
      }, hold);
    };

    cycle();

    return () => {
      clearTimeout(timer);
      s.finish?.(); // snap any half-finished morph to its end state
    };
  }, [inView, reduce, hold, sentences.length, filterId]);

  return (
    <h1 ref={ref} className={className} aria-label={sentences[0].join(" ")}>
      <svg aria-hidden focusable="false" className="absolute h-0 w-0">
        <filter id={filterId}>
          <feColorMatrix
            in="SourceGraphic"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140"
          />
        </filter>
      </svg>
      <span ref={gridRef} aria-hidden className="grid">
        {[0, 1].map((li) => (
          <span
            key={li}
            ref={(n) => {
              layerEls.current[li] = n;
            }}
            className="col-start-1 row-start-1 self-start select-none"
            // The first sentence is server-rendered and visible on load; only later ones morph in.
            style={{ opacity: li === 0 ? 1 : 0 }}
          >
            {toWords(sentences[layers[li]]).map((word, wi, all) => (
              <Fragment key={`${layers[li]}-${wi}`}>
                <span
                  className={
                    "inline-block whitespace-nowrap " +
                    (word[0]?.accent ? "pr-[0.08em] font-serif font-normal italic tracking-normal" : "")
                  }
                >
                  {word.map((g, ci) => (
                    <span key={ci} className="inline-block" style={g.color ? { color: g.color } : undefined}>
                      {g.ch}
                    </span>
                  ))}
                </span>
                {wi < all.length - 1 ? " " : null}
              </Fragment>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
