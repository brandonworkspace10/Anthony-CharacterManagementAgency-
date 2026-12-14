import type { Metadata } from "next";
import { Suspense } from "react";
import { Roster, RosterFromUrl } from "@/components/roster";
import { Container, Eyebrow } from "@/components/ui";
import { Reveal, SplitHeading } from "@/components/motion";
import { Cta } from "@/components/cta";

export const metadata: Metadata = {
  title: "Our Talent — Tribute Artists, Characters & Party Entertainers",
  description:
    "Browse Michael Jackson and Elvis tribute artists, Santa Claus, superheroes, clowns, jugglers, magicians, face painters and balloon twisters — as many performers as your event needs.",
  alternates: { canonical: "/talent" },
};

export default function TalentPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-24 pt-40 sm:pt-48">
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[60vh] w-[80vw] -translate-x-1/2 rounded-full bg-gold/[0.08] blur-[140px]" />
        <Container className="relative">
          <Reveal>
            <Eyebrow>The roster</Eyebrow>
          </Reveal>
          <SplitHeading
            as="h1"
            immediate
            delay={0.05}
            text="Find the act that *fits your crowd.*"
            className="mt-5 max-w-4xl font-display text-[clamp(46px,7vw,100px)] font-extrabold leading-[0.95] tracking-[-0.05em] text-balance"
          />
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-xl text-[17.5px] leading-relaxed text-mist">
              Filter by occasion, open any act to see real photos and performance videos, then request a quote in
              about two minutes.
            </p>
          </Reveal>
          <div className="mt-14">
            <Suspense fallback={<Roster />}>
              <RosterFromUrl />
            </Suspense>
          </div>
        </Container>
      </section>
      <Cta />
    </>
  );
}
