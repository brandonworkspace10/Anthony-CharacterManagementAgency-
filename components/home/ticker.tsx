const items = [
  "Michael Jackson Tribute",
  "Elvis Tribute",
  "Santa Claus",
  "Spider-Man",
  "Clowns",
  "Jugglers",
  "Face Painting",
  "Balloon Art",
  "Actors & Pranksters",
];

export function Ticker() {
  const row = (
    <div className="flex shrink-0 items-center" aria-hidden>
      {items.map((t) => (
        <span key={t} className="flex items-center">
          <span className="px-7 font-display text-[clamp(28px,4vw,56px)] font-bold tracking-[-0.035em] text-cream/90">
            {t}
          </span>
          <span className="text-[clamp(16px,2vw,26px)] text-gold">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="Our specialties" className="relative overflow-hidden border-y border-line bg-ink-2 py-7">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="mask-fade-x flex">
        <div className="animate-marquee-x flex will-change-transform">
          {row}
          {row}
        </div>
      </div>
    </section>
  );
}
