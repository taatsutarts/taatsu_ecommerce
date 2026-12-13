import Image from "next/image";
import Link from "next/link";
import {
  brand,
  deliveryOutlets,
  faqs,
  outletCount,
  allTarts,
  deliveryApps,
  mapEmbedUrl,
  stores,
  whatsappUrl,
} from "./data";
import { TartCard } from "./tart-card";

const flavourCount = allTarts.filter((t) => t.tag !== "Back next season").length;
const featured = ["strawberry-cheesecake", "salted-caramel", "belgian-chocolate", "tiramisu", "kunafa-chocolate", "lemon", "brownie-cheesecake", "vanilla"]
  .map((slug) => allTarts.find((t) => t.slug === slug))
  .filter((t) => t !== undefined);

const btnPrimary =
  "inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark";
const btnGhost =
  "inline-flex items-center justify-center rounded-full bg-ink/5 px-6 py-3 text-sm font-semibold transition-colors hover:bg-ink/10 hover:text-brand";

const btnWhatsapp =
  "inline-flex items-center justify-center rounded-full bg-[#25d366] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5b]";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 h-4 w-4 shrink-0 text-ink/60"
    >
      {children}
    </svg>
  );
}
const PinIcon = () => (
  <Icon>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Icon>
);
const TrainIcon = () => (
  <Icon>
    <rect x="5" y="3" width="14" height="13" rx="3" />
    <path d="M5 11h14M9 16l-2 5M15 16l2 5" />
    <circle cx="9" cy="13.5" r="0.5" />
    <circle cx="15" cy="13.5" r="0.5" />
  </Icon>
);
const ClockIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Icon>
);
const PhoneIcon = () => (
  <Icon>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </Icon>
);

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand">{children}</p>;
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-8 pt-10 sm:pb-10 sm:pt-12 md:grid-cols-2">
        <div>
          <Eyebrow>Japanese baked tarts</Eyebrow>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
            Crumbly shell.
            <br />
            <span className="text-brand">Creamy centre.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            Freshly baked tarts in classic, easy-to-love flavours like salted caramel, plus seasonal specials made with
            local produce.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/menu" className={btnPrimary}>
              View menu
            </Link>
            <a href="#stores" className={btnGhost}>
              Find a store
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image src="/menu/salted-caramel.jpg" alt="Salted caramel tart" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" preload fetchPriority="high" />
          </div>
          <div className="mt-10 relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image src="/menu/blueberry.jpg" alt="Blueberry cheesecake tarts" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" loading="eager" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section>
        <dl className="mx-auto grid max-w-6xl grid-cols-3 px-5 py-6 text-center">
          {[
            [stores.length, "Stores"],
            [outletCount, "Outlets"],
            [flavourCount, "Flavours"],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col px-2">
              <dt className="order-2 text-xs font-semibold uppercase tracking-wider text-muted sm:text-sm">{label}</dt>
              <dd className="text-3xl font-extrabold text-brand sm:text-5xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Stores */}
      <section id="stores" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-10 sm:py-12">
        <Eyebrow>Visit us</Eyebrow>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Our stores</h2>
        <p className="mt-3 max-w-2xl text-muted">Come by for a warm tart and a box to take home.</p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {stores.map((s) => (
            <article key={s.name} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm">
              <iframe
                src={mapEmbedUrl(s.mapQuery)}
                title={`Map of the Taatsu ${s.name} store`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full bg-cream-deep"
              />
              <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold">{s.name}</h3>

              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li className="flex gap-3">
                  <PinIcon />
                  <span>
                    {s.address}
                    {s.landmark && ` · ${s.landmark}`}
                  </span>
                </li>
                <li className="flex gap-3">
                  <TrainIcon />
                  <span>{s.howToReach}</span>
                </li>
                {s.hours && (
                  <li className="flex gap-3">
                    <ClockIcon />
                    <span>{s.hours}</span>
                  </li>
                )}
                <li className="flex gap-3">
                  <PhoneIcon />
                  <a href={`tel:${s.phone}`} className="hover:text-ink">
                    {s.phoneDisplay}
                  </a>
                </li>
              </ul>

              <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
                <a href={`tel:${s.phone}`} className={`${btnGhost} px-4`}>
                  Call
                </a>
                <a href={whatsappUrl(s.phone)} target="_blank" rel="noopener noreferrer" className={`${btnWhatsapp} px-4`}>
                  WhatsApp
                </a>
                <a href={s.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${btnGhost} col-span-2 px-4`}>
                  Get directions
                </a>
              </div>
              </div>
            </article>
          ))}
        </div>

        {/* Delivery */}
        <div className="mt-16 rounded-3xl bg-white p-8 shadow-sm sm:p-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-2xl font-bold">
                Delivered from {outletCount} outlets
              </h3>
              <p className="mt-2 max-w-xl text-muted">
                Can&apos;t make it to a store? Order on Swiggy, Zomato or Ownly and we&apos;ll deliver from the
                outlet closest to you.
              </p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {deliveryApps.map((app) => (
              <a
                key={app.name}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-ink/5 py-2 pl-2 pr-5 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
              >
                <span
                  className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-sm font-extrabold text-white"
                  style={{ backgroundColor: app.color }}
                >
                  {app.logo ? (
                    <Image src={app.logo} alt="" fill sizes="36px" className={app.name === "Zomato" ? "bg-white object-contain p-1" : "object-cover"} />
                  ) : (
                    app.name[0]
                  )}
                </span>
                Order on {app.name}
              </a>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-x-16 gap-y-8">
            {deliveryOutlets.map((c) => (
              <div key={c.city} className={c.areas.length > 4 ? "w-full sm:max-w-md" : ""}>
                <p className="text-sm font-bold uppercase tracking-wider text-muted">{c.city}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {c.areas.map((area) => (
                    <li key={area} className="rounded-full bg-ink/5 px-3 py-1 text-sm">
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu preview */}
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>The menu</Eyebrow>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Pick your flavour</h2>
            </div>
            <Link href="/menu" className={btnGhost}>
              Full menu ({flavourCount} flavours) →
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {featured.map((tart) => (
              <TartCard key={tart.slug} tart={tart} sizes="(min-width: 640px) 25vw, 50vw" />
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-10 sm:py-12">
        <div className="max-w-2xl">
          <Eyebrow>Our story</Eyebrow>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Simple, done really well</h2>
          <p className="mt-4 text-muted">
            We started Taatsu to bring something new to India: a short menu and great tarts at a fair price. Every
            tart is made in our central kitchen, so it tastes the same at every store.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            { img: "/hero-shell.jpg", title: "A strong foundation", text: "It all starts with the perfect crumbly tart shell." },
            { img: "/hero-classic.jpg", title: "Keeping it classic", text: "Flavours you already love, like salted caramel, made our own." },
            { img: "/hero-seasonal.jpg", title: "Seasonal specials", text: "Limited-edition flavours made with local produce throughout the year." },
          ].map((c) => (
            <div key={c.title}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image src={c.img} alt={c.title} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-28 px-5 py-10 sm:py-12">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Good to know</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white px-5 py-4 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-xl leading-none text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Franchise + Contact */}
      <section id="contact" className="mx-auto grid max-w-6xl scroll-mt-28 gap-6 px-5 pb-14 pt-4 md:grid-cols-2">
        <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-10">
          <h2 className="text-2xl font-extrabold">Partner with us</h2>
          <p className="mt-3 text-muted">
            Compact stores, a central kitchen that does the baking, and full training and process manuals to help
            you get started.
          </p>
          <a href={brand.franchiseForm} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">
            Franchise enquiry
          </a>
        </div>
        <div className="rounded-3xl bg-white p-8 sm:p-10">
          <h2 className="text-2xl font-extrabold">Get in touch</h2>
          <p className="mt-3 text-muted">For orders or feedback, we&apos;d love to hear from you.</p>
          <ul className="mt-6 space-y-3 text-sm font-semibold">
            <li>
              <a href={`tel:${brand.phone}`} className="hover:text-brand">📞 {brand.phoneDisplay}</a>
            </li>
            <li>
              <a href={whatsappUrl(brand.phone)} target="_blank" rel="noopener noreferrer" className="hover:text-brand">💬 WhatsApp us</a>
            </li>
            <li>
              <a href={`mailto:${brand.email}`} className="hover:text-brand">✉️ {brand.email}</a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
