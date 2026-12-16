import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <main>
      <Container className="py-12 sm:py-16 lg:py-20">
        <section aria-labelledby="foundation-title" className="max-w-3xl border-l-4 border-primary bg-surface px-6 py-8 shadow-sm sm:px-8">
          <Badge variant="primary">Application shell</Badge>
          <p className="mt-6 text-sm font-semibold text-accent">Undergraduate Hub</p>
          <h1 id="foundation-title" className="mt-2 text-3xl font-bold leading-tight text-main sm:text-4xl">
            UH Cover Studio
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            The shared application design system is prepared for the next approved product task.
          </p>
        </section>
      </Container>
    </main>
  );
}
