import { FileCheck2, GraduationCap, Languages } from "lucide-react";
import { Container } from "@/components/layout/container";

const values = [
  { icon: FileCheck2, label: "Free Academic Cover Generator" },
  { icon: GraduationCap, label: "Designed for University Students" },
  { icon: FileCheck2, label: "A4 Document Format" },
  { icon: Languages, label: "English and Bangla Support" },
];

export function ValueStrip() {
  return (
    <section className="border-b border-border bg-background" aria-label="Product highlights">
      <Container className="grid divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {values.map(({ icon: Icon, label }) => (
          <div key={label} className="flex min-h-20 items-center gap-3 px-2 py-4 sm:px-5">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#edf5fc] text-primary"><Icon className="size-5" aria-hidden="true" /></span>
            <p className="text-sm font-semibold text-main">{label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
