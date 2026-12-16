import { Building2, ClipboardPenLine, Eye } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  { number: "01", icon: Building2, title: "Choose Your University", text: "Select your university or choose a universal academic template." },
  { number: "02", icon: ClipboardPenLine, title: "Enter Your Information", text: "Provide academic details, including course, student, instructor, and submission information." },
  { number: "03", icon: Eye, title: "Generate Your Cover", text: "Preview the planned document and use the export options introduced in later product releases." },
];

export function HowItWorks() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="max-w-xl">
          <p className="text-sm font-bold uppercase text-accent">How it works</p>
          <SectionHeading className="mt-2">Three simple steps</SectionHeading>
        </div>
        <ol className="mt-10 grid gap-5 lg:grid-cols-3">
          {steps.map(({ number, icon: Icon, title, text }) => (
            <li key={number} className="rounded-lg border border-border bg-surface p-6">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-md bg-[#edf5fc] text-primary"><Icon className="size-5" aria-hidden="true" /></span>
                <span className="font-mono text-sm font-bold text-[#94a3b8]">{number}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-main">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
