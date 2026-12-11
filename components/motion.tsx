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
  suffix,
  label,
}: {
  text: string;
  /** Rendered after the split words, e.g. a <MorphText />. */
  suffix?: ReactNode;
  /** Accessible name; defaults to the text. */
  label?: string;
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
    <Tag ref={ref} className={className} aria-label={label ?? text.replaceAll("*", "")}>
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
        {suffix ? <> {suffix}</> : null}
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
 * Cycles through phrases in place. Outgoing words blur and drift up while the
 * next phrase's words sharpen in on the same spot, so one line melts into the
 * next. Space is reserved for the longest phrase, so nothing around it jumps.
 */
export function MorphText({
  phrases,
  className = "",
  delay = 0,
  hold = 2600,
}: {
  phrases: string[];
  className?: string;
  /** Seconds before the first phrase appears. */
  delay?: number;
  /** Milliseconds each phrase stays on screen. */
  hold?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const first = useRef(true);
  const [cycled, setCycled] = useState(false);

  useEffect(() => {
    if (reduce || !inView) return;
    const start = first.current ? delay * 1000 + 600 : 0;
    let id: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      first.current = false;
      id = setInterval(() => {
        setCycled(true);
        setIndex((i) => (i + 1) % phrases.length);
      }, hold);
    }, start);
    return () => {
      clearTimeout(t);
      clearInterval(id);
    };
  }, [reduce, inView, delay, hold, phrases.length]);

  const words = phrases[index].split(" ");
  const enterDelay = cycled ? 0.18 : delay;

  return (
    <span ref={ref} className={"relative inline-grid align-top " + className}>
      {phrases.map((p) => (
        <span key={p} aria-hidden className="invisible col-start-1 row-start-1 pr-[0.08em]">
          {p}
        </span>
      ))}
      <AnimatePresence initial>
        <motion.span key={index} className="col-start-1 row-start-1" aria-hidden>
          {words.map((w, i) => (
            <Fragment key={i}>
              <motion.span
                className="gold-text inline-block pr-[0.08em] will-change-[filter,transform,opacity]"
                initial={reduce ? false : { opacity: 0, filter: "blur(14px)", y: "0.22em", scale: 0.96 }}
                animate={{
                  opacity: 1,
                  filter: "blur(0px)",
                  y: "0em",
                  scale: 1,
                  transition: { duration: 0.7, ease: EASE, delay: enterDelay + i * 0.07 },
                }}
                exit={{
                  opacity: 0,
                  filter: "blur(14px)",
                  y: "-0.22em",
                  scale: 1.03,
                  transition: { duration: 0.45, ease: [0.4, 0, 1, 1], delay: i * 0.04 },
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
  );
}
