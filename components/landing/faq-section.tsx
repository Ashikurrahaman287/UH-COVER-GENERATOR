import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";

const faqs = [
  { question: "Is UH Cover Studio free?", answer: "Yes. UH Cover Studio is a free academic cover-page creation service with no paid plan or subscription." },
  { question: "Do I need to create an account?", answer: "No. The student workflow does not require registration, passwords, or account access." },
  { question: "Which academic documents are supported?", answer: "Supported categories include assignments, lab reports, term papers, research papers, project reports, presentations, case studies, and other academic work." },
  { question: "Can I use it if my university is not listed?", answer: "Yes. Choose Other University and enter the institution name, or use the separate Universal option." },
  { question: "Can I create group assignment cover pages?", answer: "Yes. Select one representative student and add up to 10 group members." },
  { question: "Can I use Bangla?", answer: "The product is designed to support both Bangla and English Unicode text." },
  { question: "Can I download my cover page?", answer: "Yes. PDF and high-resolution PNG downloads are available after academic information validation and explicit privacy consent." },
  { question: "Is my academic information stored?", answer: "When a student explicitly requests PDF or PNG export, academic information is submitted to the application database for submission management. Student names and IDs are personal information, not anonymous data." },
];

export function FAQSection() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <Container className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="text-sm font-bold uppercase text-accent">Common questions</p>
          <SectionHeading className="mt-2">Frequently asked questions</SectionHeading>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map((faq) => (
            <details key={faq.question} className="group bg-surface px-5 open:bg-white">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset sm:text-base">
                {faq.question}
                <span className="grid size-7 shrink-0 place-items-center rounded-md border border-border text-primary transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="pb-5 pr-10 text-sm leading-7 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
