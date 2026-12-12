"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/lib/acts";
import { useLenis } from "./smooth-scroll";
import { EASE } from "./motion";

export function Gallery({ images }: { images: Img[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const [dir, setDir] = useState(0);
  const lenis = useLenis();
  const touch = useRef<number | null>(null);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((i) => (i === null ? i : (i + d + images.length) % images.length));
    },
    [images.length],
  );

  useEffect(() => {
    if (index === null) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [index, go, lenis]);

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {images.map((im, i) => (
          <motion.li
            key={im.src}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            transition={{ duration: 0.54, delay: (i % 4) * 0.06, ease: EASE }}
            className="mb-3 break-inside-avoid sm:mb-4"
          >
            <button
              type="button"
              onClick={() => {
                setDir(0);
                setIndex(i);
              }}
              className="group relative block w-full overflow-hidden rounded-[20px] bg-ink-3 ring-1 ring-white/10 focus-visible:outline-2 focus-visible:outline-gold"
              aria-label={`Open ${im.alt}`}
            >
              <Image
                src={im.src}
                style={{ objectPosition: im.pos }}
                alt={im.alt}
                width={im.w}
                height={im.h}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                placeholder="blur"
                blurDataURL={im.blur}
                className="h-auto w-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {index !== null ? (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 backdrop-blur-xl"
            onClick={() => setIndex(null)}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touch.current === null) return;
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touch.current = null;
            }}
          >
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 80, scale: dir === 0 ? 0.94 : 1 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir * -80 }}
                transition={{ duration: 0.36, ease: EASE }}
                className="relative h-[82vh] w-[92vw] max-w-[1200px]"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={images[index].src}
                  style={{ objectPosition: images[index].pos }}
                  alt={images[index].alt}
                  fill
                  sizes="92vw"
                  placeholder="blur"
                  blurDataURL={images[index].blur}
                  className="object-contain"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 text-[14px] text-cream/80">
              <span className="tabular-nums">
                {index + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => setIndex(null)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-cream transition-colors hover:bg-white/10"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <LightboxArrow side="left" onClick={() => go(-1)} />
            <LightboxArrow side="right" onClick={() => go(1)} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function LightboxArrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={side === "left" ? "Previous photo" : "Next photo"}
      className={
        "absolute top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/50 text-[20px] text-cream backdrop-blur transition-colors hover:border-gold hover:bg-gold hover:text-ink sm:grid " +
        (side === "left" ? "left-5" : "right-5")
      }
    >
      {side === "left" ? "←" : "→"}
    </button>
  );
}
