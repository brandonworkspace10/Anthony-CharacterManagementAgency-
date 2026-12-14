import type { Metadata } from "next";
import { share } from "@/lib/share";
import { JoinForm } from "@/components/join-form";
import { Container, Eyebrow } from "@/components/ui";
import { Reveal, SplitHeading } from "@/components/motion";

export const metadata: Metadata = {
  title: "Join the Roster — Performers Wanted",
  description:
    "Tribute artists, costumed characters, clowns, jugglers, face painters and balloon twisters: apply to join the BDA roster.",
  ...share(
    "/join",
    "Join the Roster — Performers Wanted | BDA",
    "Tribute artists, costumed characters, clowns, jugglers, face painters and balloon twisters: apply to join the BDA roster.",
  ),
  alternates: { canonical: "/join" },
};

const perks = [
  ["More bookings, less chasing", "We bring the clients and handle the back-and-forth, so you can focus on the show."],
  ["Events that fit you", "Birthdays, corporate parties, festivals, holiday visits and more."],
  ["A team behind you", "Clear event details up front and one point of contact for every booking."],
];

export default function JoinPage() {
  return (
    <section className="relative overflow-hidden pb-28 pt-36 sm:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-40 h-[60vh] w-[60vw] rounded-full bg-ruby/[0.08] blur-[140px]"
      />
      <Container className="relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <Reveal>
            <Eyebrow>Performers wanted</Eyebrow>
          </Reveal>
          <SplitHeading
            as="h1"
            immediate
            delay={0.05}
            text="Bring your act to *our stage.*"
            className="mt-5 font-display text-[clamp(44px,5.6vw,80px)] font-extrabold leading-[0.95] tracking-[-0.05em] text-balance"
          />
          <Reveal delay={0.17}>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-mist">
              We&apos;re always looking for reliable, professional talent — tribute artists, costumed characters,
              clowns, jugglers, face painters and balloon twisters.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-6">
            {perks.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={0.23 + i * 0.08} className="border-l-2 border-gold/60 pl-5">
                <p className="font-display text-[19px] font-bold tracking-[-0.02em]">{t}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-mist">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={0.1}>
          <JoinForm />
        </Reveal>
      </Container>
    </section>
  );
}
