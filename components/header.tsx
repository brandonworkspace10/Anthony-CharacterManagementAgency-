"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { acts } from "@/lib/acts";
import { site } from "@/lib/site";
import { ButtonLink, Logo, PhoneIcon } from "./ui";
import { useLenis } from "./smooth-scroll";
import { EASE } from "./motion";

const links = [
  { href: "/#occasions", label: "Occasions" },
  { href: "/#how", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
  { href: "/join", label: "Join the roster" },
];

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState(false);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 480 && y > prev && !menu && !mega);
  });

  useEffect(() => {
    if (menu) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        setMega(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.42, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
        onMouseLeave={() => setMega(false)}
      >
        <div
          className={
            "transition-[background-color,border-color,backdrop-filter] duration-500 " +
            (scrolled || mega
              ? "border-b border-line bg-ink/75 backdrop-blur-xl"
              : "border-b border-transparent bg-transparent")
          }
        >
          <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
            <Link href="/" aria-label={`${site.name} — home`} onClick={() => setMenu(false)}>
              <Logo />
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
              <Link
                href="/talent"
                onMouseEnter={() => setMega(true)}
                onFocus={() => setMega(true)}
                onClick={() => setMega(false)}
                aria-expanded={mega}
                aria-controls="mega-menu"
                aria-haspopup="true"
                className="flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] font-medium text-cream/80 transition-colors hover:text-cream xl:px-4"
              >
                Talent
                <svg
                  viewBox="0 0 12 12"
                  className={"h-3 w-3 transition-transform duration-300 " + (mega ? "rotate-180" : "")}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden
                >
                  <path d="M3 4.5l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onMouseEnter={() => setMega(false)}
                  className="whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] font-medium text-cream/80 transition-colors hover:text-cream xl:px-4"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={site.phoneHref}
                className="hidden items-center gap-2 whitespace-nowrap text-[14.5px] font-medium text-cream/85 transition-colors hover:text-gold md:flex lg:hidden xl:flex"
              >
                <PhoneIcon />
                {site.phone}
              </a>
              <span className="hidden sm:block">
                <ButtonLink href="/book" className="whitespace-nowrap !px-5 !py-2.5">
                  Get a free quote
                </ButtonLink>
              </span>
              <button
                type="button"
                onClick={() => setMenu((v) => !v)}
                aria-expanded={menu}
                aria-controls="mobile-menu"
                aria-label={menu ? "Close menu" : "Open menu"}
                className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 lg:hidden"
              >
                <span
                  className={
                    "absolute h-[1.5px] w-[18px] bg-cream transition-transform duration-500 ease-[var(--ease-out-expo)] " +
                    (menu ? "rotate-45" : "-translate-y-[4px]")
                  }
                />
                <span
                  className={
                    "absolute h-[1.5px] w-[18px] bg-cream transition-transform duration-500 ease-[var(--ease-out-expo)] " +
                    (menu ? "-rotate-45" : "translate-y-[4px]")
                  }
                />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mega ? (
              <motion.div
                id="mega-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.33, ease: EASE }}
                className="hidden overflow-hidden lg:block"
              >
                <div className="mx-auto grid max-w-[1320px] grid-cols-6 gap-4 px-8 pb-8 pt-2">
                  {acts.map((a, i) => (
                    <motion.div
                      key={a.slug}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.36, delay: 0.03 + i * 0.04, ease: EASE }}
                    >
                      <Link
                        href={`/talent/${a.slug}`}
                        onClick={() => setMega(false)}
                        className="group block"
                      >
                        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-3">
                          <Image
                            src={a.card.src}
                            style={{ objectPosition: a.card.pos }}
                            alt={a.card.alt}
                            fill
                            sizes="200px"
                            placeholder="blur"
                            blurDataURL={a.card.blur}
                            className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent" />
                        </div>
                        <p className="mt-3 text-[14px] font-semibold leading-tight text-cream group-hover:text-gold">
                          {a.short}
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-mist">{a.kicker}</p>
                      </Link>
                    </motion.div>
                  ))}
                </div>
                <div className="mx-auto flex max-w-[1320px] items-center justify-between border-t border-line px-8 py-4 text-[13.5px]">
                  <span className="text-mist">Not sure which act fits? We&apos;ll recommend one.</span>
                  <Link href="/talent" onClick={() => setMega(false)} className="font-semibold text-gold hover:text-gold-2">
                    View the full roster →
                  </Link>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu ? (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 38px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 38px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 38px)" }}
            transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-ink px-6 pb-10 pt-28 lg:hidden"
            data-lenis-prevent
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {[{ href: "/talent", label: "All talent" }, ...acts.map((a) => ({ href: `/talent/${a.slug}`, label: a.short })), ...links].map(
                (l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.42, delay: 0.12 + i * 0.04, ease: EASE }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setMenu(false)}
                      className="flex items-center justify-between border-b border-line py-3.5 font-display text-[26px] font-bold tracking-[-0.03em]"
                    >
                      {l.label}
                      <span className="text-base text-gold">→</span>
                    </Link>
                  </motion.div>
                ),
              )}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.35, ease: EASE }}
              className="mt-8 grid gap-3"
            >
              <ButtonLink href="/book" onClick={() => setMenu(false)} className="w-full">
                Get a free quote
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="ghost" arrow={false} className="w-full">
                <span className="inline-flex items-center gap-2">
                  <PhoneIcon /> Call {site.phone}
                </span>
              </ButtonLink>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
