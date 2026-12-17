import Link from "next/link";
import { Check, FileText, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="overflow-hidden border-b border-border bg-surface">
      <Container className="grid items-center gap-12 py-14 lg:grid-cols-[1fr_0.9fr] lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase text-accent">Academic cover pages, simplified</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.08] text-main sm:text-5xl lg:text-[56px]">
            Create professional academic cover pages in minutes.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Create clean, professional cover pages for assignments, lab reports, term papers, projects, and research papers without complicated formatting.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/create" className="w-full sm:w-auto"><Button className="w-full sm:w-auto">Create Your Cover</Button></Link>
            <Link href="/templates" className="w-full sm:w-auto"><Button variant="outline" className="w-full sm:w-auto">Explore Templates</Button></Link>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-muted">
            <li className="flex items-center gap-2"><Check className="size-4 text-success" aria-hidden="true" />Free to use</li>
            <li className="flex items-center gap-2"><Check className="size-4 text-success" aria-hidden="true" />A4 document format</li>
            <li className="flex items-center gap-2"><Check className="size-4 text-success" aria-hidden="true" />No account required</li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] rounded-lg border border-border bg-background p-3 shadow-md sm:p-5" aria-label="Example academic cover page preview">
          <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-error" />
              <span className="size-2.5 rounded-full bg-warning" />
              <span className="size-2.5 rounded-full bg-success" />
            </div>
            <span className="text-xs font-semibold text-muted">A4 preview</span>
          </div>
          <div className="grid grid-cols-[36%_64%] gap-3">
            <div className="hidden min-h-[390px] rounded-md border border-border bg-surface p-3 sm:block">
              <div className="space-y-3">
                <div className="h-2 w-16 rounded bg-border" /><div className="h-9 rounded border border-border" /><div className="h-2 w-20 rounded bg-border" /><div className="h-9 rounded border border-border" /><div className="h-2 w-14 rounded bg-border" /><div className="h-9 rounded border border-border" />
              </div>
            </div>
            <div className="relative aspect-[210/297] min-h-[390px] rounded-sm border border-border bg-white px-5 py-8 text-center shadow-sm">
              <div className="mx-auto grid size-12 place-items-center rounded-full border border-primary/30 bg-background text-xs font-bold text-primary">UH</div>
              <p className="mt-3 text-[10px] font-bold uppercase text-main">Example University</p>
              <p className="mt-1 text-[8px] text-muted">Department of Computer Science</p>
              <div className="mt-8">
                <p className="text-[8px] font-bold uppercase text-accent">Assignment</p>
                <p className="mx-auto mt-2 max-w-[180px] text-sm font-bold leading-snug text-main">Database Management Systems</p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3 text-left text-[8px] text-main">
                <div><p className="font-bold">Student</p><p>Example Student</p><p>ID: UH-0001</p></div>
                <div><p className="font-bold">Instructor</p><p>Example Instructor</p><p>Lecturer</p></div>
              </div>
              <p className="absolute bottom-5 left-0 right-0 text-[8px] text-muted">Submission Date: 16 December 2026</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-muted">
            <span className="flex items-center gap-1"><FileText className="size-3.5" aria-hidden="true" />A4 portrait</span>
            <span className="flex items-center gap-1"><ShieldCheck className="size-3.5" aria-hidden="true" />Preview example</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
