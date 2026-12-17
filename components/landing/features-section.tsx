import { BookOpenCheck, Building2, Eye, FileDown, Languages, UserRoundCheck, Users, Workflow } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  { icon: BookOpenCheck, title: "Multiple Academic Formats", text: "Designed for assignments, lab reports, term papers, research papers, project reports, presentations, case studies, and more." },
  { icon: Building2, title: "University-Oriented Templates", text: "Universal templates lead the experience, with 10 clearly identified UH-designed institution-specific templates." },
  { icon: Eye, title: "Live Document Preview", text: "Review a real-time A4 portrait preview while preparing the cover page." },
  { icon: FileDown, title: "PDF and PNG Export", text: "Download PDF or high-resolution PNG output after providing explicit consent." },
  { icon: Languages, title: "Bangla and English Support", text: "Support Unicode text in both Bangla and English content." },
  { icon: Users, title: "Group Assignment Support", text: "Choose one representative and add up to 10 group members." },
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
