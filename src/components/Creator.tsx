import { creator, links, travelStats } from "@/data/content";

const STATS = [
  { value: creator.followers, label: "takipçi" },
  { value: travelStats.countries, label: "ülke" },
  { value: travelStats.provinces, label: "il" },
];

/** Instagram sayfasının kendisi: resmî profil gömmesi, son gönderiler otomatik güncellenir. */
export default function Creator() {
  return (
    <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_440px]">
      <div>
        <h3 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          {creator.brand}
        </h3>
        <p className="mt-4 max-w-md leading-relaxed text-muted">
          Gezdiğim yerleri kameraya alıp Instagram ve YouTube&apos;da
          paylaşıyorum. Son gönderilerim burada.
        </p>

        <dl className="mt-6 flex gap-8">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-travel">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={links.instagram}
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-full bg-[#b45309] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#92400e]"
          >
            Instagram&apos;da takip et
          </a>
          <a
            href={links.youtube}
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-full border border-line px-6 py-3 text-sm text-fg transition hover:border-travel hover:text-travel"
          >
            YouTube&apos;da izle
          </a>
        </div>
      </div>

      <div className="@container overflow-hidden rounded-2xl border border-line bg-white">
        {/* loading="lazy": Instagram ancak bu bölüme yaklaşılınca yüklenir. */}
        <iframe
          src={`https://www.instagram.com/${creator.handle}/embed/`}
          title={`Instagram: @${creator.handle}`}
          loading="lazy"
          scrolling="no"
          // Üst bilgi (~146px) + 3 sütunda 2 sıra kare gönderi (genişliğin 2/3'ü)
          className="block h-[calc(146px+66.6cqw)] w-full"
        />
      </div>
    </div>
  );
}
