import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";

const universities = ["East West University", "BRAC University", "North South University"];

export function UniversitiesSection() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-accent">University coverage</p>
            <SectionHeading className="mt-2">Made for university students in Bangladesh</SectionHeading>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Start with a universal academic cover template or explore the institutions we are prioritizing.
            </p>
          </div>
          <Link href="/universities" className="inline-flex min-h-11 items-center justify-center gap-2 self-end justify-self-start rounded-md border border-border bg-surface px-4 text-sm font-semibold text-primary transition-colors hover:bg-[#edf5fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:justify-self-end">
            Explore Universities <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {universities.map((university) => (
            <article key={university} className="flex min-h-24 items-center gap-3 rounded-lg border border-border bg-surface p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-md bg-background text-primary"><Building2 className="size-5" aria-hidden="true" /></span>
              <div><p className="text-sm font-semibold text-main">{university}</p><p className="mt-1 text-xs text-muted">University priority</p></div>
            </article>
          ))}
          <article className="flex min-h-24 items-center gap-3 rounded-lg border border-primary/30 bg-[#edf5fc] p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-md bg-primary text-sm font-bold text-white">UH</span>
            <div><p className="text-sm font-semibold text-main">Universal Template</p><p className="mt-1 text-xs text-muted">Available for other institutions</p></div>
          </article>
        </div>
        <p className="mt-4 text-xs text-muted">University names are listed for planning only. No official university endorsement is claimed.</p>
      </Container>
    </section>
  );
}
