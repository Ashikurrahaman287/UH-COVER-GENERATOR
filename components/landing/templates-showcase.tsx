import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";

const templates = [
  { name: "UH Classic", description: "Traditional and structured", accent: "#0756A5" },
  { name: "UH Modern", description: "Clean contemporary layout", accent: "#55A9F5" },
  { name: "UH Professional", description: "Polished formal submission", accent: "#008C98" },
  { name: "UH Technical", description: "Clear technical hierarchy", accent: "#172B45" },
  { name: "UH Research", description: "Formal research format", accent: "#64748B" },
  { name: "UH Group", description: "Organized team submission", accent: "#0756A5" },
];

export function TemplatesShowcase() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase text-accent">Template direction</p>
            <SectionHeading className="mt-2">Start with a clear academic style</SectionHeading>
          </div>
          <Link href="/templates" className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-primary sm:self-auto">
            Explore Templates <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((template, index) => (
            <article key={template.name} className="overflow-hidden rounded-lg border border-border bg-surface">
              <div className="border-b border-border bg-background p-5">
                <div className="mx-auto aspect-[210/297] max-h-52 w-[55%] rounded-sm border border-border bg-white px-4 py-5 shadow-sm">
                  <div className="mx-auto size-6 rounded-full" style={{ backgroundColor: template.accent }} />
                  <div className="mx-auto mt-3 h-1 w-20 rounded bg-main/70" />
                  <div className="mx-auto mt-2 h-1 w-28 rounded bg-border" />
                  <div className="mt-8 space-y-2">
                    <div className="h-1 rounded bg-border" /><div className="h-1 w-4/5 rounded bg-border" /><div className="h-1 w-3/5 rounded bg-border" />
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-2"><div className="h-8 rounded bg-background" /><div className="h-8 rounded bg-background" /></div>
                </div>
              </div>
              <div className="p-5"><p className="text-xs font-semibold text-accent">Template {String(index + 1).padStart(2, "0")}</p><h3 className="mt-1 text-base font-semibold text-main">{template.name}</h3><p className="mt-1 text-sm text-muted">{template.description}</p></div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
