import Link from "next/link";
import { ArrowRight, LockKeyhole, UserRoundX } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function PrivacySection() {
  return (
    <section className="border-y border-border bg-surface py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 rounded-lg border border-border bg-background p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase text-accent">Privacy and simplicity</p>
            <SectionHeading className="mt-2">Your academic work. A simpler way to present it.</SectionHeading>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              The planned workflow will not require student registration or passwords. When students submit cover information, it is intended to be stored in the application&apos;s backend for the service to operate. The full Privacy Policy will explain the handling and purpose of that information.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-main">
              <span className="flex items-center gap-2"><UserRoundX className="size-4 text-primary" aria-hidden="true" />No registration</span>
              <span className="flex items-center gap-2"><LockKeyhole className="size-4 text-primary" aria-hidden="true" />Clear information notice planned</span>
            </div>
          </div>
          <Link href="/privacy" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-semibold text-primary transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            Read Privacy Policy <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
