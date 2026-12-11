import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pt-24">
      <Container>
        <p className="font-serif text-[28px] italic text-gold">This act isn&apos;t on the bill.</p>
        <h1 className="mt-4 font-display text-[clamp(56px,10vw,140px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
          404
        </h1>
        <p className="mt-6 max-w-md text-[17px] text-mist">The page you&apos;re looking for has left the stage.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to the homepage</ButtonLink>
          <ButtonLink href="/talent" variant="ghost">
            Browse talent
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
