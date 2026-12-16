import Link from "next/link";
import { Container } from "@/components/layout/container";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="font-bold text-main">Undergraduate Hub</p>
          <p className="mt-1 text-sm text-muted">UH Cover Studio</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
          <Link className="text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" href="/">Home</Link>
          <Link className="text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" href="/create">Create Cover</Link>
          <Link className="text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" href="/templates">Templates</Link>
          <Link className="text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" href="/universities">Universities</Link>
          <Link className="text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" href="/about">About</Link>
          <Link className="text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" href="/privacy">Privacy Policy</Link>
          <Link className="text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" href="/contact">Contact</Link>
        </nav>
        <p className="text-xs text-muted sm:col-span-2 lg:col-span-1">
          Copyright 2026 Undergraduate Hub
        </p>
      </Container>
    </footer>
  );
}
