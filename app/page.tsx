import { Hero } from "@/components/home/hero";
import { Ticker } from "@/components/home/ticker";
import { Spotlight } from "@/components/home/spotlight";
import { Occasions } from "@/components/home/occasions";
import { Steps } from "@/components/home/steps";
import { Why } from "@/components/home/why";
import { Faq } from "@/components/home/faq";
import { Cta } from "@/components/cta";
import { Roster } from "@/components/roster";
import { Container, Eyebrow, ButtonLink } from "@/components/ui";
import { Reveal, SplitHeading } from "@/components/motion";
import { faqs } from "@/lib/faq";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Ticker />

      <section id="talent" className="relative py-28 sm:py-36">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <Reveal>
                <Eyebrow>The roster</Eyebrow>
              </Reveal>
              <SplitHeading
                text="Meet the *talent.*"
                className="mt-5 font-display text-[clamp(44px,6vw,84px)] font-extrabold leading-[0.95] tracking-[-0.05em]"
              />
            </div>
            <Reveal delay={0.15}>
              <ButtonLink href="/talent" variant="ghost">
                View full roster
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-10">
            <Roster />
          </div>
        </Container>
      </section>

      <Spotlight />
      <Occasions />
      <Steps />
      <Why />
      <Faq />
      <Cta />
    </>
  );
}
