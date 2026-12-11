import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "gold" | "ghost" | "dark" | "light";

const styles: Record<Variant, string> = {
  gold: "bg-gold text-ink hover:bg-gold-2 shadow-[0_10px_40px_-10px_rgba(245,185,66,0.6)]",
  ghost: "border border-white/15 text-cream hover:border-white/40 hover:bg-white/5",
  dark: "bg-ink text-cream hover:bg-ink-3",
  light: "border border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/5",
};

export function ButtonLink({
  href,
  children,
  variant = "gold",
  className = "",
  arrow = true,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
} & Omit<ComponentProps<"a">, "href">) {
  const cls =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-[15px] font-semibold tracking-[-0.01em] transition-[background-color,border-color,transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] active:scale-[0.97] " +
    styles[variant] +
    " " +
    className;
  const inner = (
    <>
      <span className="relative">{children}</span>
      {arrow ? <Arrow /> : null}
    </>
  );
  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      {inner}
    </a>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span className={"relative inline-flex h-4 w-4 overflow-hidden " + className} aria-hidden>
      <svg
        viewBox="0 0 16 16"
        className="absolute inset-0 h-4 w-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg
        viewBox="0 0 16 16"
        className="absolute inset-0 h-4 w-4 -translate-x-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={
        "inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.22em] text-gold " +
        className
      }
    >
      <span className="text-[10px]">✦</span>
      {children}
    </p>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={"mx-auto w-full max-w-[1320px] px-5 sm:px-8 " + className}>{children}</div>;
}

export function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path
        d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={"inline-flex items-center gap-2.5 " + className}>
      <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gold text-ink">
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
          <path d="M12 1.5l2.6 7.1 7.4.3-5.8 4.6 2 7.2L12 16.6l-6.2 4.1 2-7.2L2 8.9l7.4-.3z" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-extrabold tracking-[-0.02em]">East Coast</span>
        <span className="mt-[3px] text-[9.5px] font-semibold uppercase tracking-[0.32em] text-mist">
          Entertainment
        </span>
      </span>
    </span>
  );
}
