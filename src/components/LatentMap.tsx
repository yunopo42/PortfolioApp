"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "flag-icons/css/flag-icons.min.css";
import data from "@/data/latent.json";
import BrandIcon, { PlayLogo, type BrandName } from "./BrandIcon";

type Point = {
  id: string;
  label: string;
  kind: string;
  href: string;
  icon?: string;
  flag?: string;
  x: number;
  y: number;
};

const points = data.points as Point[];
const byId = new Map(points.map((p) => [p.id, p]));
const queries = data.queries.map((q) => {
  const hits = q.hits.map(([id, score]) => ({
    point: byId.get(id as string)!,
    score: score as number,
  }));
  // Sorunun haritadaki yeri: bulduğu üç sonucun ağırlık merkezi.
  const mean = (k: "x" | "y") => hits.reduce((s, h) => s + h.point[k], 0) / hits.length;
  return { text: q.q, hits, x: mean("x"), y: mean("y") };
});

const fmt = (n: number) => n.toFixed(3).replace(".", ",");

const RING: Record<string, string> = {
  project: "border-tech/60",
  travel: "border-travel/60",
  skill: "border-line",
};

/** Logosu olmayanlar için: TSE, SQL gibi kısa adlar aynen, diğerleri iki harf. */
function shortName(label: string) {
  const first = label.split(" ")[0];
  return first.length <= 3 ? first : first.slice(0, 2);
}

function Glyph({ p }: { p: Point }) {
  if (p.flag) return <span className={`fi fi-${p.flag} rounded-[2px] text-[2.7cqw]`} />;
  if (p.icon === "googleplay") return <PlayLogo className="h-[52%] w-[52%]" />;
  if (p.icon) return <BrandIcon name={p.icon as BrandName} className="h-[52%] w-[52%]" />;
  return (
    <span className="font-display text-[2.4cqw] font-bold leading-none">
      {shortName(p.label)}
    </span>
  );
}

/**
 * Sitedeki işlerin gerçek embedding haritası. Konumlar ve skorlar
 * scripts/anlam-haritasi.py ile önceden hesaplandı; burada model çalışmıyor.
 */
export default function LatentMap() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<string | null>(null);
  const q = queries[active];
  const rank = new Map(q.hits.map((h, i) => [h.point.id, i]));

  return (
    <div className="min-w-0">
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0" role="group" aria-label="Haritaya soru sor">
        {queries.map((x, i) => (
          <button
            key={x.text}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`min-h-9 shrink-0 rounded-lg px-3 text-left text-xs transition ${
              i === active ? "bg-fg text-ink" : "bg-line/50 text-fg/80 hover:text-fg"
            }`}
          >
            {x.text}
          </button>
        ))}
      </div>

      <div className="@container relative mt-3 aspect-[5/4] w-full">
        <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full" aria-hidden>
          <AnimatePresence>
            {q.hits.map((h, i) => (
              <motion.line
                key={`${active}-${h.point.id}`}
                x1={q.x * 100}
                y1={q.y * 80}
                x2={h.point.x * 100}
                y2={h.point.y * 80}
                stroke="var(--color-fg)"
                strokeWidth={0.7 - i * 0.18}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.12, ease: "easeOut" }}
              />
            ))}
          </AnimatePresence>
          <motion.circle
            r={1.1}
            fill="var(--color-fg)"
            initial={false}
            animate={{ cx: q.x * 100, cy: q.y * 80 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </svg>

        {points.map((p) => {
          const r = rank.get(p.id);
          const hit = r !== undefined;
          // Etiket, hemen üstteki ya da altındaki başka bir sonucu kapatmasın.
          const near = (dir: 1 | -1) =>
            hit &&
            q.hits.some(({ point: o }) => {
              const dy = (o.y - p.y) * dir;
              return o.id !== p.id && Math.abs(o.x - p.x) < 0.2 && dy > 0 && dy < 0.25;
            });
          const above = p.y > 0.9 || (near(1) && !near(-1) && p.y > 0.1);
          const named = r === 0 || hover === p.id;
          return (
            <a
              key={p.id}
              href={p.href}
              aria-label={p.label}
              onMouseEnter={() => setHover(p.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(p.id)}
              onBlur={() => setHover(null)}
              style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }}
              className={`absolute flex h-[7.2cqw] w-[7.2cqw] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[24%] border bg-surface text-fg transition duration-300 ${
                hit
                  ? `${r === 0 || hover === p.id ? "z-20" : "z-10"} scale-[1.3] border-fg shadow-lg shadow-fg/15`
                  : `${RING[p.kind]} ${hover === p.id ? "z-20 scale-125" : "opacity-80"}`
              }`}
            >
              <Glyph p={p} />
              {hit && (
                <span className="absolute -left-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-fg text-[9px] font-semibold text-ink">
                  {r + 1}
                </span>
              )}
              {named && (
                <span
                  className={`pointer-events-none absolute whitespace-nowrap rounded bg-fg px-1.5 py-0.5 text-[9px] font-medium leading-tight text-ink sm:text-[10px] ${
                    above ? "bottom-[112%]" : "top-[112%]"
                  } ${p.x > 0.82 ? "right-0" : p.x < 0.18 ? "left-0" : "left-1/2 -translate-x-1/2"}`}
                >
                  {p.label}
                </span>
              )}
            </a>
          );
        })}
      </div>

      <div className="mt-3 rounded-2xl border border-line bg-surface px-5 py-4">
        <ol className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-3" aria-live="polite">
          {q.hits.map((h, i) => (
            <li key={h.point.id}>
              <a href={h.point.href} className="flex items-baseline justify-between gap-3 py-1 text-fg hover:underline hover:underline-offset-4 sm:block">
                <span className="font-medium">
                  <span className="mr-1.5 text-muted">{i + 1}.</span>
                  {h.point.label}
                </span>
                <span className="font-mono text-xs text-muted sm:block sm:pl-5">{fmt(h.score)}</span>
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Konumlar ve benzerlik skorları {data.model} ile kendi bilgisayarımda hesaplandı.
        </p>
      </div>
    </div>
  );
}
