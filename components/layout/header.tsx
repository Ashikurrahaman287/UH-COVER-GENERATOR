"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Container } from "@/components/layout/container";
import { MobileNavigation } from "@/components/layout/mobile-navigation";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Create Cover", href: "/create" },
  { label: "Templates", href: "/templates" },
  { label: "Universities", href: "/universities" },
  { label: "About", href: "/about" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label="UH Cover Studio home"
        >
          <Image
            src="/undergraduate-hub-logo.png"
            alt=""
            width={44}
            height={44}
            priority
            className="size-11 shrink-0 object-contain"
            aria-hidden="true"
          />
          <span className="min-w-0 leading-tight">
            <span className="block text-xs font-semibold text-accent">Undergraduate Hub</span>
            <span className="block truncate text-base font-bold text-main">UH Cover Studio</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${active ? "bg-[#edf5fc] text-primary" : "text-muted hover:bg-background hover:text-primary"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <MobileNavigation items={navigation} />
      </Container>
    </header>
  );
}
