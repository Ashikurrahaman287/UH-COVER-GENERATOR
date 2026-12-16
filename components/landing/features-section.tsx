import { BookOpenCheck, Building2, Eye, FileDown, Languages, UserRoundCheck, Users, Workflow } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  { icon: BookOpenCheck, title: "Multiple Academic Formats", text: "Designed for assignments, lab reports, term papers, research papers, project reports, presentations, case studies, and more." },
  { icon: Building2, title: "University-Oriented Templates", text: "Universal templates will lead the experience, with institution-specific templates added progressively when verified." },
  { icon: Eye, title: "Live Document Preview", text: "A planned A4 preview will show your information as you prepare the cover page." },
  { icon: FileDown, title: "PDF and PNG Export", text: "PDF and PNG download options are planned for a later implementation phase." },
  { icon: Languages, title: "Bangla and English Support", text: "The product direction includes dependable Unicode text support for both languages." },
  { icon: Users, title: "Group Assignment Support", text: "The planned workflow includes a representative student and additional group members." },
  { icon: Workflow, title: "Simple Workflow", text: "The experience is designed to reduce formatting work and keep cover creation straightforward." },
  { icon: UserRoundCheck, title: "No Student Account Required", text: "Students will not need registration, passwords, or an account to use the generator." },
];

export function FeaturesSection() {
  return (
    <section className="border-y border-border bg-surface py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase text-accent">Core experience</p>
          <SectionHeading className="mt-2">Built around the academic submission workflow</SectionHeading>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-lg border border-border bg-white p-5">
              <span className="grid size-10 place-items-center rounded-md bg-background text-primary"><Icon className="size-5" aria-hidden="true" /></span>
              <h3 className="mt-5 text-base font-semibold text-main">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
