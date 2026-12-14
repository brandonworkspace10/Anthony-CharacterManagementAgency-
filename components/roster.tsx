"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { acts, occasions, type OccasionId } from "@/lib/acts";
import { ActCard } from "./act-card";
import { EASE } from "./motion";

type Filter = OccasionId | "all";

export function Roster({ initial = "all", syncUrl = false }: { initial?: Filter; syncUrl?: boolean }) {
  const [filter, setFilter] = useState<Filter>(initial);
  const list = filter === "all" ? acts : acts.filter((a) => a.occasions.includes(filter));
  const active = occasions.find((o) => o.id === filter);

  const choose = (f: Filter) => {
    setFilter(f);
    if (syncUrl) {
      const url = f === "all" ? "/talent" : `/talent?occasion=${f}`;
      window.history.replaceState(null, "", url);
    }
  };

  return (
    <LayoutGroup>
      <div
        role="tablist"
        aria-label="Filter talent by occasion"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {[{ id: "all" as const, label: "All talent" }, ...occasions].map((o) => {
          const on = filter === o.id;
          return (
            <button
              key={o.id}
              role="tab"
              aria-selected={on}
              type="button"
              onClick={() => choose(o.id)}
              className={
                "relative shrink-0 rounded-full px-4 py-2.5 text-[14px] font-medium transition-colors duration-300 " +
                (on ? "text-ink" : "text-cream/75 ring-1 ring-inset ring-white/12 hover:text-cream hover:ring-white/30")
              }
            >
              {on ? (
                <motion.span
                  layoutId="roster-pill"
                  className="absolute inset-0 rounded-full bg-gold"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="relative">{o.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={filter}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-6 min-h-[28px] max-w-2xl text-[16px] text-mist"
        >
          {active ? active.blurb : "Every specialty, one booking agency. Tap any act to see real photos and videos."}
        </motion.p>
      </AnimatePresence>

      <motion.ul layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((a, i) => (
            <motion.li
              key={a.slug}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
              transition={{ duration: 0.4, delay: i * 0.03, ease: EASE }}
            >
              <ActCard act={a} image={a.cover} priority={i < 3} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}

export function RosterFromUrl() {
  const params = useSearchParams();
  const raw = params.get("occasion");
  const initial: Filter = occasions.some((o) => o.id === raw) ? (raw as OccasionId) : "all";
  return <Roster key={initial} initial={initial} syncUrl />;
}
