import Link from "next/link";
import { Container } from "@/components/layout/container";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-accent">Our Products</p>
          <nav aria-label="Undergraduate Hub products" className="mt-4 grid gap-2 text-sm">
            <a className="text-muted transition-colors hover:text-primary" href="https://library.undergraduatehub.com" target="_blank" rel="noreferrer">Undergraduate HUB Library</a>
            <a className="text-muted transition-colors hover:text-primary" href="https://journal.undergraduatehub.com" target="_blank" rel="noreferrer">Undergraduate Journal</a>
            <a className="text-muted transition-colors hover:text-primary" href="https://e-sports.undergraduatehub.com" target="_blank" rel="noreferrer">Undergraduate E-Sports</a>
            <a className="text-muted transition-colors hover:text-primary" href="https://shop.undergraduatehub.com" target="_blank" rel="noreferrer">Undergraduate HUB Shop</a>
          </nav>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-accent">Connect</p>
          <nav aria-label="Social media" className="mt-4 grid gap-2 text-sm">
            <a className="text-muted transition-colors hover:text-primary" href="https://www.facebook.com/undergraduate.hub" target="_blank" rel="noreferrer">Facebook ↗</a>
            <a className="text-muted transition-colors hover:text-primary" href="https://instagram.com/undergraduatehub_Com" target="_blank" rel="noreferrer">Instagram ↗</a>
            <a className="text-muted transition-colors hover:text-primary" href="https://www.linkedin.com/company/undergraduate-hub" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </nav>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-accent">Backed By</p>
          <div className="mt-4 grid gap-2 text-sm text-muted">
            <a className="transition-colors hover:text-primary" href="https://spudblocks.com" target="_blank" rel="noreferrer">Spudblocks</a>
            <p>Saga Lab</p>
            <p>AGT Venture</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-accent">UH Cover Studio</p>
          <nav aria-label="Footer navigation" className="mt-4 grid gap-2 text-sm">
            <Link className="text-muted transition-colors hover:text-primary" href="/">Home</Link>
            <Link className="text-muted transition-colors hover:text-primary" href="/create">Create Cover</Link>
            <Link className="text-muted transition-colors hover:text-primary" href="/templates">Templates</Link>
            <Link className="text-muted transition-colors hover:text-primary" href="/universities">Universities</Link>
            <Link className="text-muted transition-colors hover:text-primary" href="/privacy">Privacy Policy</Link>
          </nav>
        </div>

        <p className="border-t border-border pt-5 text-center text-[11px] font-semibold uppercase leading-5 text-muted sm:col-span-2 lg:col-span-4">
          © 2026 - 2027 UNDERGRADUATE HUB | TECHNOLOGY PARTNER - SAGA LAB &amp; SPUDBLOCKS | BACKED BY - AGT VENTURE
        </p>
      </Container>
    </footer>
  );
}
