import type { Metadata } from "next";
import Link from "next/link";
import { brand, menuSections } from "../data";
import { TartCard } from "../tart-card";

export const metadata: Metadata = {
  title: "Menu | Taatsu Japanese Baked Tarts",
  description:
    "Taatsu's full menu: cheesecake tarts, seasonal strawberry and mango specials, savoury tarts, gift sets and cold brews at our stores.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand">Our menu</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Freshly baked tarts</h1>
      <p className="mt-4 max-w-2xl text-muted">
        A crumbly, buttery shell with a soft, creamy centre. What&apos;s available can change by outlet and season, so
        call ahead if you&apos;re after a particular one.
      </p>

      <nav className="mt-8 flex flex-wrap gap-2">
        {menuSections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-full bg-ink/5 px-4 py-2 text-sm font-semibold hover:bg-ink/10"
          >
            {s.title}
          </a>
        ))}
      </nav>

      {menuSections.map((section) => (
        <section key={section.id} id={section.id} className="mt-10 scroll-mt-28">
          <h2 className="text-2xl font-bold">{section.title}</h2>
          {section.note && <p className="mt-1 text-sm text-muted">{section.note}</p>}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {section.items.map((item) => (
              <TartCard
                key={item.slug}
                tart={item}
                showDescription
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              />
            ))}
          </div>
        </section>
      ))}

      <div className="mt-16 flex flex-col items-start gap-4 rounded-3xl bg-cream-deep p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">Ordering in bulk or for an event?</h2>
          <p className="text-muted">Call us and we&apos;ll put together a box.</p>
        </div>
        <div className="flex w-full gap-3 sm:w-auto">
          <a
            href={`tel:${brand.phone}`}
            className="flex-1 whitespace-nowrap rounded-full bg-brand px-5 py-3 text-center text-sm font-semibold text-white hover:bg-brand-dark sm:flex-none"
          >
            Call us
          </a>
          <Link href="/#stores" className="flex-1 whitespace-nowrap rounded-full bg-ink/5 px-5 py-3 text-center text-sm font-semibold hover:bg-ink/10 hover:text-brand sm:flex-none">
            Find a store
          </Link>
        </div>
      </div>
    </div>
  );
}
