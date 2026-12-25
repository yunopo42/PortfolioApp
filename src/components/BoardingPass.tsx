import Image from "next/image";
import { profile, projects, travelStats } from "@/data/content";

const FIELDS = [
  { label: "İl", value: travelStats.provinces },
  { label: "Ülke", value: travelStats.countries },
  { label: "Proje", value: projects.length },
  { label: "GNO", value: "3.42" },
];

// Süs amaçlı barkod: çizgi kalınlıkları sabit bir diziden geliyor.
const BARS = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 1, 2, 4, 1, 2, 3, 1, 1, 2, 1, 4, 1, 3, 2, 1, 1, 3];

/** Mühendis + gezgin kimliğini tek nesnede toplayan biniş kartı. */
export default function BoardingPass() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-3xl border border-line bg-surface shadow-xl shadow-tech/10">
      <div className="flex items-center justify-between bg-[#0b5f76] px-6 py-3 text-sm text-white">
        <span className="font-medium">Biniş kartı</span>
        <span>Erasmus+ 2025/26</span>
      </div>

      <div className="flex items-center gap-4 px-6 pt-6">
        <Image
          src="/profil.jpg"
          alt={profile.name}
          width={176}
          height={220}
          loading="eager"
          sizes="88px"
          className="h-[110px] w-[88px] rounded-xl object-cover"
        />
        <div className="min-w-0">
          <p className="text-xs text-muted">Yolcu</p>
          <p className="font-display text-xl font-semibold leading-tight text-fg">
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-travel">{profile.tagline}</p>
        </div>
      </div>

      <div className="flex items-center gap-4 px-6 py-6">
        <div>
          <p className="font-display text-4xl font-bold tracking-tight text-fg">KYA</p>
          <p className="text-xs text-muted">Konya</p>
        </div>
        <svg viewBox="0 0 120 32" className="min-w-0 flex-1 text-travel" aria-hidden>
          <path d="M4 26Q60 -8 116 26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="4" cy="26" r="3" fill="currentColor" />
          <circle cx="116" cy="26" r="3" fill="currentColor" />
          <path d="M53 4l5 4-5 5h3l9-4.500 5-.5-5-.5L56 4z" fill="currentColor" />
        </svg>
        <div className="text-right">
          <p className="font-display text-4xl font-bold tracking-tight text-fg">LUZ</p>
          <p className="text-xs text-muted">Lublin</p>
        </div>
      </div>

      {/* Koparma çizgisi */}
      <div className="relative border-t-2 border-dashed border-line" aria-hidden>
        <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full border border-line bg-ink" />
        <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full border border-line bg-ink" />
      </div>

      <dl className="grid grid-cols-4 gap-2 px-6 pt-6">
        {FIELDS.map((f) => (
          <div key={f.label} className="flex flex-col-reverse">
            <dd className="font-display text-2xl font-semibold text-fg">{f.value}</dd>
            <dt className="text-xs text-muted">{f.label}</dt>
          </div>
        ))}
      </dl>

      <div className="flex h-10 items-stretch justify-between my-5 px-6" aria-hidden>
        {BARS.map((w, i) => (
          <span key={i} className="bg-fg/80" style={{ width: w * 1.5 }} />
        ))}
      </div>
    </div>
  );
}
