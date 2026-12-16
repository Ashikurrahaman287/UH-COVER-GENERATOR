import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";

const faqs = [
  { question: "Is UH Cover Studio free?", answer: "The product is designed as a free academic cover-page creation service. No paid plan or subscription is part of the planned product scope." },
  { question: "Do I need to create an account?", answer: "No. The planned workflow does not require student registration, passwords, or account access." },
  { question: "Which academic documents are supported?", answer: "The planned categories include assignments, lab reports, term papers, research papers, project reports, presentations, case studies, and other academic work." },
  { question: "Can I use it if my university is not listed?", answer: "Yes. A Universal Template option is intended for students from institutions that are not included in the university directory." },
  { question: "Can I create group assignment cover pages?", answer: "Yes. The planned product is designed to support representative student details and additional group members." },
  { question: "Can I use Bangla?", answer: "The product is designed to support both Bangla and English Unicode text." },
  { question: "Can I download my cover page?", answer: "PDF and PNG download options are planned. They are not available until the dedicated export implementation is completed." },
  { question: "Is my academic information stored?", answer: "The project intends to store submitted academic information in its application backend. It is not appropriate to describe identifiable submissions as anonymous. A dedicated Privacy Policy will explain the collection and purpose." },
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
