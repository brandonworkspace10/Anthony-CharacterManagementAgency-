import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { acts, getAct } from "@/lib/acts";
import { site } from "@/lib/site";
import { ActHero, MobileBookBar } from "@/components/act-hero";
import { Gallery } from "@/components/gallery";
import { Videos } from "@/components/videos";
import { ActCard } from "@/components/act-card";
import { Cta } from "@/components/cta";
import { Faq } from "@/components/home/faq";
import { Container, Eyebrow } from "@/components/ui";
import { Reveal, SplitHeading } from "@/components/motion";

export function generateStaticParams() {
  return acts.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/talent/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const act = getAct(slug);
  if (!act) return {};
  return {
    title: act.seoTitle,
    description: act.seoDescription,
    alternates: { canonical: `/talent/${act.slug}` },
    openGraph: {
      title: `${act.name} | ${site.name}`,
      description: act.seoDescription,
      images: [{ url: act.hero.src, width: act.hero.w, height: act.hero.h, alt: act.hero.alt }],
    },
  };
}

export default async function ActPage({ params }: PageProps<"/talent/[slug]">) {
  const { slug } = await params;
  const act = getAct(slug);
  if (!act) notFound();

  const overlap = (a: (typeof acts)[number]) => a.occasions.filter((o) => act.occasions.includes(o)).length;
  const others = acts
    .filter((a) => a.slug !== act.slug)
    .sort((a, b) => overlap(b) - overlap(a))
    .slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${site.url}/talent/${act.slug}#service`,
        name: act.name,
        serviceType: act.seoTitle.split(" — ")[0],
        description: act.intro,
        url: `${site.url}/talent/${act.slug}`,
        image: (act.gallery.length ? act.gallery.slice(0, 4) : [act.hero]).map((g) => `${site.url}${g.src}`),
        provider: { "@id": `${site.url}/#business` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${act.name} packages`,
          itemListElement: act.formats.map((f) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: f } })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/talent/${act.slug}#faq`,
        mainEntity: act.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Talent", item: `${site.url}/talent` },
          { "@type": "ListItem", position: 3, name: act.name, item: `${site.url}/talent/${act.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
      />
      <ActHero act={act} />

      <section className="border-t border-line py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <Reveal>
              <Eyebrow>What to expect</Eyebrow>
            </Reveal>
            <div className="mt-6 space-y-5">
              {act.body.map((p, i) => (
                <Reveal key={i} delay={0.04 * i}>
                  <p className="text-[18px] leading-relaxed text-cream/85 text-pretty">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <ul className="grid gap-4">
            {act.highlights.map((h, i) => (
              <Reveal
                as="li"
                key={h.title}
                delay={i * 0.08}
                className="flex gap-5 rounded-[24px] border border-line bg-ink-2 p-7"
              >
                <span className="font-display text-[15px] font-bold text-gold">0{i + 1}</span>
                <div>
                  <p className="font-display text-[22px] font-bold leading-tight tracking-[-0.03em]">{h.title}</p>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-mist">{h.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {act.videos.length ? (
        <section className="py-20 sm:py-28">
          <Container>
            <div className="mb-10 flex items-end justify-between gap-6">
              <SplitHeading
                text="See it *live.*"
                className="font-display text-[clamp(38px,5vw,68px)] font-extrabold leading-[0.95] tracking-[-0.045em]"
              />
              <p className="hidden text-[14.5px] text-mist sm:block">
                {act.videos.length} performance video{act.videos.length === 1 ? "" : "s"}
              </p>
            </div>
            <Videos videos={act.videos} />
          </Container>
        </section>
      ) : null}

      {act.gallery.length ? (
        <section className="py-20 sm:py-28">
          <Container>
            <div className="mb-10 flex items-end justify-between gap-6">
              <SplitHeading
                text="From *real events.*"
                className="font-display text-[clamp(38px,5vw,68px)] font-extrabold leading-[0.95] tracking-[-0.045em]"
              />
              <p className="hidden text-[14.5px] text-mist sm:block">{act.gallery.length} photos · tap to enlarge</p>
            </div>
            <Gallery images={act.gallery} />
          </Container>
        </section>
      ) : null}

      <Faq items={act.faqs} eyebrow={`${act.name} · FAQ`} heading="Questions, *answered.*" />

      <section className="border-t border-line py-24 sm:py-32">
        <Container>
          <Reveal>
            <Eyebrow>Pairs well with</Eyebrow>
          </Reveal>
          <SplitHeading
            text="Make it a *double bill.*"
            className="mt-5 font-display text-[clamp(36px,4.6vw,62px)] font-extrabold leading-[0.95] tracking-[-0.045em]"
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 0.08}>
                <ActCard act={a} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <Cta title={`Ready to book *${act.short}?*`} act={act.slug} />
      <MobileBookBar act={act} />
    </>
  );
}
