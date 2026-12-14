import type { Metadata } from "next";
import { share } from "@/lib/share";
import { Suspense } from "react";
import { QuoteForm, QuoteFormFromUrl } from "@/components/quote-form";
import { Container, Eyebrow, PhoneIcon } from "@/components/ui";
import { Reveal, SplitHeading } from "@/components/motion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a Free Entertainment Quote",
  description:
    "Request a free, no-obligation quote for tribute artists, Santa, superheroes, clowns, jugglers, magicians and face painters — one performer or a full cast.",
  ...share(
    "/book",
    "Get a Free Entertainment Quote | BDA",
    "Request a free, no-obligation quote for tribute artists, Santa, superheroes, clowns, jugglers, magicians and face painters — one performer or a full cast.",
  ),
  alternates: { canonical: "/book" },
};

const promises = [
  ["Free & no obligation", "Requesting a quote costs nothing and commits you to nothing."],
  ["One clear price", "Act, timing and any travel fee — all spelled out before you book."],
  ["Real people", "You'll hear back from the team that books your performer."],
];

export default function BookPage() {
  return (
    <section className="relative overflow-hidden pb-28 pt-36 sm:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-[60vh] w-[60vw] rounded-full bg-gold/[0.08] blur-[140px]"
      />
      <Container className="relative grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Eyebrow>Free quote</Eyebrow>
          </Reveal>
          <SplitHeading
            as="h1"
            immediate
            delay={0.05}
            text="Let's book your *showstopper.*"
            className="mt-5 font-display text-[clamp(44px,5.6vw,80px)] font-extrabold leading-[0.95] tracking-[-0.05em] text-balance"
          />
          <Reveal delay={0.17}>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-mist">
              Three quick steps. We&apos;ll check performer availability for your date and come back with a clear quote.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-5">
            {promises.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={0.23 + i * 0.08} className="flex gap-4">
                <span className="mt-1 text-gold">✦</span>
                <span>
                  <span className="block font-display text-[17px] font-bold tracking-[-0.02em]">{t}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-mist">{d}</span>
                </span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.35}>
            <div className="mt-10 rounded-[24px] border border-line p-6">
              <p className="text-[14px] text-mist">Rather talk it through?</p>
              <a
                href={site.phoneHref}
                className="mt-2 inline-flex items-center gap-2 font-display text-[26px] font-bold tracking-[-0.03em] text-cream hover:text-gold"
              >
                <PhoneIcon className="h-5 w-5" /> {site.phone}
              </a>
              <p className="mt-1 text-[14px] text-mist">
                Or email{" "}
                <a
                  href={site.emailHref}
                  className="text-cream underline decoration-white/20 underline-offset-4 hover:text-gold"
                >
                  {site.email}
                </a>
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Suspense fallback={<QuoteForm />}>
            <QuoteFormFromUrl />
          </Suspense>
        </Reveal>
      </Container>
    </section>
  );
}
