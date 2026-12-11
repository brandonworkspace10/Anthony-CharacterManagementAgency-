"use client";

import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "motion/react";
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

const CHAR_STAGGER = 0.028;
const CHAR_DURATION = 0.95;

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
 * plus an ending (gold italic serif). Nothing moves: the old and new sentences
 * sit on the same spot and morph letter by letter, left to right. A gooey
 * alpha-threshold filter (only on while morphing) makes the blurring letters
 * melt into each other like liquid instead of simply cross-fading.
 */
export function MorphHeadline({
  sentences,
  className = "",
  delay = 0,
  hold = 6000,
}: {
  sentences: [lead: string, ending: string][];
  className?: string;
  /** Seconds before the first sentence appears. */
  delay?: number;
  /** Milliseconds each sentence stays on screen. */
  hold?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const filterId = "morph-goo-" + useId().replaceAll(":", "");
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [cycled, setCycled] = useState(false);
  const [settled, setSettled] = useState(-1);
  const morphing = !reduce && settled !== index;

  const words = toWords(sentences[index]);
  const letters = words.reduce((n, w) => n + w.length, 0);
  const start = cycled ? 0.08 : delay;

  // Keep the goo filter on only while letters are mid-morph; at rest the text renders crisp.
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setSettled(index), (start + 0.12 + letters * CHAR_STAGGER + CHAR_DURATION + 0.15) * 1000);
    return () => clearTimeout(t);
  }, [index, reduce, start, letters]);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = setInterval(() => {
      setCycled(true);
      setIndex((i) => (i + 1) % sentences.length);
    }, hold);
    return () => clearInterval(id);
  }, [reduce, inView, hold, sentences.length]);

  let k = 0;
  return (
    <h1 ref={ref} className={className} aria-label={sentences[0].join(" ")}>
      <svg aria-hidden className="absolute h-0 w-0">
        <filter id={filterId}>
          <feColorMatrix
            in="SourceGraphic"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
          />
        </filter>
      </svg>
      <span
        aria-hidden
        className="grid"
        style={{ filter: morphing ? `url(#${filterId}) blur(0.5px)` : undefined }}
      >
        <AnimatePresence initial>
          <span key={index} className="col-start-1 row-start-1 self-start">
            {words.map((word, wi) => (
              <Fragment key={wi}>
                <span
                  className={
                    "inline-block whitespace-nowrap " +
                    (word[0]?.accent ? "pr-[0.08em] font-serif font-normal italic tracking-normal" : "")
                  }
                >
                  {word.map((g) => {
                    const i = k++;
                    return (
                      <motion.span
                        key={i}
                        className="inline-block"
                        style={g.color ? { color: g.color } : undefined}
                        initial={reduce ? false : { opacity: 0, filter: "blur(14px)" }}
                        animate={{
                          opacity: 1,
                          filter: "blur(0px)",
                          transition: { duration: CHAR_DURATION, ease: "easeInOut", delay: start + 0.12 + i * CHAR_STAGGER },
                        }}
                        exit={{
                          opacity: 0,
                          filter: "blur(14px)",
                          transition: { duration: CHAR_DURATION, ease: "easeInOut", delay: i * CHAR_STAGGER },
                        }}
                      >
                        {g.ch}
                      </motion.span>
                    );
                  })}
                </span>
                {wi < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </span>
        </AnimatePresence>
      </span>
    </h1>
  );
}
