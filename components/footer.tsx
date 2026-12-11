import Link from "next/link";
import { acts, occasions } from "@/lib/acts";
import { site } from "@/lib/site";
import { Container, Logo } from "./ui";

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink pt-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-6 text-[15px] leading-relaxed text-mist">
              An independent entertainment booking agency. One call books tribute artists, Santa, superheroes,
              party entertainers and on-camera talent — from Maine to Florida.
            </p>
            <div className="mt-6 flex flex-col gap-1.5 text-[15px]">
              <a href={site.phoneHref} className="font-semibold text-cream hover:text-gold">
                {site.phone}
              </a>
              <a href={site.emailHref} className="text-mist hover:text-gold">
                {site.email}
              </a>
            </div>
          </div>

          <FooterCol title="Talent">
            {acts.map((a) => (
              <FooterLink key={a.slug} href={`/talent/${a.slug}`}>
                {a.short}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Occasions">
            {occasions.map((o) => (
              <FooterLink key={o.id} href={`/talent?occasion=${o.id}`}>
                {o.label}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Company">
            <FooterLink href="/book">Get a free quote</FooterLink>
            <FooterLink href="/#how">How it works</FooterLink>
            <FooterLink href="/#faq">FAQ</FooterLink>
            <FooterLink href="/join">Join the roster</FooterLink>
            {site.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14.5px] text-mist transition-colors hover:text-cream"
                >
                  Facebook · {s.label} ↗
                </a>
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="mt-16 border-t border-line pt-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-mist/70">Serving the East Coast</p>
          <p className="mt-3 text-[14px] leading-relaxed text-mist">
            {site.states.map(([, name]) => name).join(" · ")}
          </p>
        </div>

        <div aria-hidden className="pointer-events-none mt-14 select-none overflow-hidden">
          <p className="whitespace-nowrap font-display text-[17vw] font-extrabold leading-[0.8] tracking-[-0.06em] text-white/[0.035] lg:text-[13.5vw]">
            East Coast
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-8 text-[12.5px] text-mist/80 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {site.name}. Independent entertainment booking service.
          </p>
          <p className="max-w-xl md:text-right">
            Characters and tributes are portrayed by independent performers. Not affiliated with or endorsed by any
            rights holder or estate.
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-cream/60">{title}</p>
      <ul className="mt-5 flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-[14.5px] text-mist transition-colors hover:text-cream">
        {children}
      </Link>
    </li>
  );
}
