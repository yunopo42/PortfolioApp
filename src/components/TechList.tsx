import BrandIcon, { brandFor } from "./BrandIcon";

/** Teknolojiler: logosu olan logosuyla, olmayan yalnızca adıyla. */
export default function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-fg/85" aria-label="Teknolojiler">
      {items.map((t) => {
        const brand = brandFor(t);
        return (
          <li key={t} className="inline-flex items-center gap-1.5">
            {brand && <BrandIcon name={brand} className="h-3.5 w-3.5" />}
            {t}
          </li>
        );
      })}
    </ul>
  );
}
