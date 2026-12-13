import Image from "next/image";
import Link from "next/link";
import { brand } from "./data";

const nav = [
  { href: "/#stores", label: "Stores" },
  { href: "/menu", label: "Menu" },
  { href: "/#story", label: "Our Story" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 pb-3 pt-5 sm:px-8 sm:pt-6">
        <Link href="/" aria-label="Taatsu home">
          <Image
            src="/taatsu-logo.png"
            alt="Taatsu, Japanese Baked Tarts"
            width={973}
            height={256}
            className="h-10 w-auto sm:h-11"
            loading="eager"
          />
        </Link>
        <nav className="hidden gap-8 text-[15px] font-semibold sm:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-brand">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/menu"
          className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark sm:hidden"
        >
          Menu
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© Taatsu Tarts</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {brand.instagram && (
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              Instagram
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
