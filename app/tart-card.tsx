import Image from "next/image";
import type { MenuItem } from "./data";

export function TartCard({
  tart,
  sizes,
  showDescription = false,
}: {
  tart: MenuItem;
  sizes: string;
  showDescription?: boolean;
}) {
  const faded = tart.tag === "Back next season";
  return (
    <figure className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-deep">
        {tart.photo ? (
          <Image
            src={`/menu/${tart.slug}.jpg`}
            alt={tart.name}
            fill
            sizes={sizes}
            className={`object-cover transition-transform duration-300 group-hover:scale-105 ${faded ? "opacity-60 grayscale-[40%]" : ""}`}
          />
        ) : (
          <div className="flex h-full items-center justify-center p-4 text-center text-xs font-semibold text-muted">
            Photo coming soon
          </div>
        )}
        {tart.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-ink">
            {tart.tag}
          </span>
        )}
      </div>
      <figcaption className="flex-1 px-4 py-3">
        <p className="text-sm font-semibold">{tart.name}</p>
        {showDescription && tart.description && (
          <p className="mt-1 text-xs leading-relaxed text-muted">{tart.description}</p>
        )}
      </figcaption>
    </figure>
  );
}
