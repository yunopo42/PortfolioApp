/** STSb-TR, 1.379 cümle çifti, Spearman ×100 ve %95 güven aralığı (bootstrap).
    Kaynak: github.com/yunopo42/bilge-embedding-1b-degerlendirme, results/sts.csv */
const ROWS = [
  { model: "Bilge-embedding-1B", score: 83.88, low: 82.05, high: 85.56 },
  { model: "multilingual-e5-large", score: 81.81, low: 79.65, high: 83.85 },
  { model: "BGE-m3", score: 79.77, low: 77.49, high: 81.87 },
  { model: "Qwen3-Embedding-0.6B", score: 75.13, low: 72.38, high: 77.61 },
];
const MIN = 70;
const MAX = 90;
const TICKS = [70, 75, 80, 85, 90];
const pos = (v: number) => `${((v - MIN) / (MAX - MIN)) * 100}%`;
const fmt = (v: number) => v.toFixed(2).replace(".", ",");

export default function ModelScores() {
  return (
    <figure>
      <figcaption className="text-sm font-medium text-fg">
        Türkçe anlamsal benzerlik puanı
        <span className="block font-normal text-muted">
          STSb-TR, 1.379 cümle çifti. Çizgiler %95 güven aralığı.
        </span>
      </figcaption>

      <ul className="mt-5 space-y-4">
        {ROWS.map((r, i) => (
          <li key={r.model} tabIndex={0} className="group relative rounded outline-offset-4">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className={i === 0 ? "font-medium text-fg" : "text-muted"}>{r.model}</span>
              <span className="font-mono text-fg tabular-nums">{fmt(r.score)}</span>
            </div>
            <div className="relative mt-1.5 h-4">
              {TICKS.map((t) => (
                <span key={t} className="absolute inset-y-0 w-px bg-line" style={{ left: pos(t) }} aria-hidden />
              ))}
              <span
                className={`absolute top-1/2 h-0.5 -translate-y-1/2 rounded ${i === 0 ? "bg-tech" : "bg-muted/60"}`}
                style={{ left: pos(r.low), width: `${((r.high - r.low) / (MAX - MIN)) * 100}%` }}
              />
              <span
                className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-surface ${i === 0 ? "bg-tech" : "bg-muted"}`}
                style={{ left: pos(r.score) }}
              />
              <span
                role="tooltip"
                className="pointer-events-none absolute bottom-full z-10 -translate-x-1/2 whitespace-nowrap rounded bg-fg px-2 py-1 text-xs text-ink opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
                style={{ left: pos(r.score) }}
              >
                {fmt(r.low)} ile {fmt(r.high)} arası
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div className="relative mt-1 h-4 text-[11px] text-muted" aria-hidden>
        {TICKS.map((t, i) => (
          <span
            key={t}
            className={`absolute ${i === 0 ? "" : i === TICKS.length - 1 ? "-translate-x-full" : "-translate-x-1/2"}`}
            style={{ left: pos(t) }}
          >
            {t}
          </span>
        ))}
      </div>
    </figure>
  );
}
