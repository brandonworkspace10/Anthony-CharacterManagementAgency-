"use client";

import Image from "next/image";
import Link from "next/link";
import type { Act, Img } from "@/lib/acts";

export function ActCard({
  act,
  priority = false,
  image = act.card,
}: {
  act: Act;
  priority?: boolean;
  /** Defaults to the act's card photo; the roster passes its cover art. */
  image?: Img;
}) {
  return (
    <Link
      href={`/talent/${act.slug}`}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
      className="spotlight group relative block aspect-[4/5] overflow-hidden rounded-[28px] bg-ink-3 ring-1 ring-white/10 transition-shadow duration-700 hover:ring-gold/40 hover:shadow-[0_30px_80px_-30px_rgba(245,185,66,0.35)]"
    >
      <Image
        src={image.src}
        style={{ objectPosition: image.pos }}
        alt={image.alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        placeholder="blur"
        blurDataURL={image.blur}
        className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.08]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />

      <div className="absolute left-5 top-5 z-[2] flex gap-2">
        <span className="rounded-full bg-ink/60 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-cream/90 backdrop-blur-md">
          {act.kicker}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-[2] p-6 sm:p-7">
        <h3 className="font-display text-[28px] font-bold leading-[1.02] tracking-[-0.035em] text-cream sm:text-[30px]">
          {act.name}
        </h3>
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
          <p className="overflow-hidden text-[15px] leading-relaxed text-cream/75">
            <span className="block pt-3">{act.intro}</span>
          </p>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-[13px] text-mist">
            {[
              act.gallery.length ? `${act.gallery.length} photos` : "",
              act.videos.length ? `${act.videos.length} video${act.videos.length === 1 ? "" : "s"}` : "",
            ]
              .filter(Boolean)
              .join(" · ") || "Photos coming soon"}
          </span>
          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-cream transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-[-45deg] group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
