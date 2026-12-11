"use client";

import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { Fragment, useEffect, useRef, useState, type ReactNode, type ElementType } from "react";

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

/**
 * A headline that cycles through whole sentences. Each sentence is a lead
 * (display font) plus an ending (gold italic serif). Outgoing words blur and
 * drift up while the next sentence sharpens in on the same spot, left to right.
 * The block's height glides to fit the current sentence, so there's never a gap
 * under a short line.
 */
export function MorphHeadline({
  sentences,
  className = "",
  delay = 0,
  hold = 4800,
}: {
  sentences: [lead: string, ending: string][];
  className?: string;
  /** Seconds before the first sentence appears. */
  delay?: number;
  /** Milliseconds each sentence stays on screen. */
  hold?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [cycled, setCycled] = useState(false);
  const [current, setCurrent] = useState<HTMLElement | null>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = setInterval(() => {
      setCycled(true);
      setIndex((i) => (i + 1) % sentences.length);
    }, hold);
    return () => clearInterval(id);
  }, [reduce, inView, hold, sentences.length]);

  useEffect(() => {
    if (!current) return;
    const ro = new ResizeObserver(() => setHeight(current.offsetHeight));
    ro.observe(current);
    return () => ro.disconnect();
  }, [current]);

  const [lead, ending] = sentences[index];
  const words = [
    ...lead.split(" ").map((w) => ({ w, accent: false })),
    ...ending.split(" ").map((w) => ({ w, accent: true })),
  ];
  const start = cycled ? 0.12 : delay;

  return (
    <h1 ref={ref} className={className} aria-label={sentences[0].join(" ")}>
      <motion.span
        aria-hidden
        className="block"
        initial={false}
        animate={{ height: height ?? "auto" }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <span className="grid">
          <AnimatePresence initial>
            <motion.span
              key={index}
              ref={(n: HTMLElement | null) => {
                if (n) setCurrent(n);
              }}
              className="col-start-1 row-start-1 self-start"
            >
              {words.map(({ w, accent }, i) => (
                <Fragment key={i}>
                  <motion.span
                    className={
                      "inline-block will-change-[filter,transform,opacity] " +
                      (accent ? "gold-text pr-[0.08em] font-serif font-normal italic tracking-normal" : "")
                    }
                    initial={reduce ? false : { opacity: 0, filter: "blur(14px)", y: "0.2em" }}
                    animate={{
                      opacity: 1,
                      filter: "blur(0px)",
                      y: "0em",
                      transition: { duration: 0.75, ease: EASE, delay: start + i * 0.05 },
                    }}
                    exit={{
                      opacity: 0,
                      filter: "blur(14px)",
                      y: "-0.2em",
                      transition: { duration: 0.45, ease: [0.4, 0, 1, 1], delay: i * 0.03 },
                    }}
                  >
                    {w}
                  </motion.span>
                  {i < words.length - 1 ? " " : null}
                </Fragment>
              ))}
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.span>
    </h1>
  );
}
