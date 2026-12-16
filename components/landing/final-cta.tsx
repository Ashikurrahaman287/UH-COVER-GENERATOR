import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  return (
    <section className="bg-primary py-12 text-white sm:py-16">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">Ready to create your academic cover page?</h2>
          <p className="mt-2 text-sm text-[#dcecff] sm:text-base">Save time on formatting and focus on your academic work.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/create"><Button className="w-full bg-white text-primary hover:bg-[#edf5fc] sm:w-auto">Create Your Cover</Button></Link>
          <Link href="/templates"><Button variant="outline" className="w-full border-white/40 bg-transparent text-white hover:bg-white/10 sm:w-auto">Explore Templates</Button></Link>
        </div>
      </Container>
    </section>
  );
}
