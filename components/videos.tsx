"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import type { Video } from "@/lib/acts";
import { EASE } from "./motion";

export function Videos({ videos }: { videos: Video[] }) {
  const tall = videos.filter((v) => v.h >= v.w);
  const wide = videos.filter((v) => v.w > v.h);
  const cols = wide.length * 2 + tall.length;
  if (cols <= 4) {
    // e.g. one widescreen + one or two verticals: share a single row, widescreen spans two columns.
    return (
      <VideoGrid videos={[...wide, ...tall]} className={cols === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"} spanWide />
    );
  }
  if (wide.length && cols % 5 === 0) {
    // Fills whole rows of five: each widescreen spans two columns beside the verticals.
    return (
      <VideoGrid
        videos={[...tall.slice(0, 3), ...wide, ...tall.slice(3)]}
        className="grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
        spanWide
      />
    );
  }
  return (
    <div className="grid gap-3 sm:gap-4">
      {tall.length ? (
        <VideoGrid
          videos={tall}
          className={
            "grid-cols-2 md:grid-cols-3 " +
            // Pick a desktop column count that fills whole rows.
            (tall.length % 5 === 0
              ? "lg:grid-cols-5"
              : tall.length % 4 === 0
                ? "lg:grid-cols-4"
                : tall.length % 3 === 0
                  ? "lg:grid-cols-3"
                  : "lg:grid-cols-5")
          }
        />
      ) : null}
      {wide.length ? <VideoGrid videos={wide} className="sm:grid-cols-2" /> : null}
    </div>
  );
}

function VideoGrid({
  videos,
  className,
  spanWide = false,
}: {
  videos: Video[];
  className: string;
  spanWide?: boolean;
}) {
  const [playing, setPlaying] = useState<number | null>(null);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  const play = (i: number) => {
    const v = refs.current[i];
    document.querySelectorAll("video").forEach((other) => {
      if (other !== v) other.pause();
    });
    setPlaying(i);
    if (v) {
      v.preload = "auto";
      v.play().catch(() => {});
    }
  };

  return (
    <ul className={"grid gap-3 sm:gap-4 " + className}>
      {videos.map((v, i) => {
        const wide = v.w > v.h;
        return (
          <motion.li
            key={v.src}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            transition={{ duration: 0.54, delay: (i % 4) * 0.07, ease: EASE }}
            className={spanWide && wide ? "sm:col-span-2 sm:h-full" : ""}
          >
            <div
              className={
                "group relative overflow-hidden rounded-[20px] bg-ink-3 ring-1 ring-white/10 " +
                (wide ? (spanWide ? "aspect-video sm:aspect-auto sm:h-full" : "aspect-video") : "aspect-[9/16]")
              }
            >
              <video
                ref={(el) => {
                  refs.current[i] = el;
                }}
                src={v.src}
                poster={v.poster}
                preload="none"
                playsInline
                controls={playing === i}
                onPause={() => setPlaying((p) => (p === i ? null : p))}
                onEnded={() => setPlaying(null)}
                className="h-full w-full bg-black object-contain"
                aria-label={v.title}
              />
              {playing !== i ? (
                <button
                  type="button"
                  onClick={() => play(i)}
                  className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-ink/85 via-ink/10 to-transparent p-4 text-left"
                  aria-label={`Play video: ${v.title}`}
                >
                  <span />
                  <span className="flex items-end justify-between gap-3">
                    <span className="font-display text-[15px] font-semibold leading-tight text-cream sm:text-[17px]">
                      {v.title}
                    </span>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold text-ink shadow-[0_10px_30px_-5px_rgba(245,185,66,0.6)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110">
                      <svg viewBox="0 0 16 16" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden>
                        <path d="M4 2.5v11l9-5.5z" />
                      </svg>
                    </span>
                  </span>
                </button>
              ) : null}
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}
