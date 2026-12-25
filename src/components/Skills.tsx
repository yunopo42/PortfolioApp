import { skills } from "@/data/content";
import BrandIcon, { brandFor } from "./BrandIcon";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <Section id="yetkinlikler" index="05" title="Yetkinlikler">
      <dl>
        {skills.map((s) => (
          <Reveal key={s.group}>
            <div className="grid gap-4 border-b border-line py-6 sm:grid-cols-[180px_1fr] sm:gap-8">
              <dt className="font-display text-lg font-semibold text-fg">{s.group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2.5">
                  {s.items.map((item) => {
                    const brand = brandFor(item);
                    return (
                      <li
                        key={item}
                        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-line bg-surface px-3 text-sm text-fg"
                      >
                        {brand && <BrandIcon name={brand} className="h-[18px] w-[18px]" />}
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
