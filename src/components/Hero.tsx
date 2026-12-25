import { profile } from "@/data/content";
import LatentMap from "./LatentMap";
import Social from "./Social";

// Cümlenin multilingual-e5-large tokenizer'ından çıkan gerçek parçaları.
const TOKENS = ["Dil", " modelleri", "ni", " çalışan", " ürünler", "e", " dönüştü", "r", "üyorum", "."];
const TINTS = ["bg-tok-1", "bg-tok-2", "bg-tok-3", "bg-tok-4"];

export default function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-start gap-12 px-6 pb-20 pt-10 sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
      <div className="min-w-0 lg:sticky lg:top-28">
        <h1
          id="hero-name"
          className="font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl"
        >
          {profile.name}
        </h1>
        <p className="mt-5 text-lg text-tech sm:text-xl">{profile.headline}</p>

        <p className="mt-10 font-display text-3xl font-semibold leading-[1.35] tracking-tight sm:text-4xl sm:leading-[1.35]">
          <span className="sr-only">{TOKENS.join("")}</span>
          <span aria-hidden>
            {TOKENS.map((t, i) => (
              <span key={i}>
                {t.startsWith(" ") && " "}
                <span
                  className={`token rounded-[0.2em] py-[0.08em] ${TINTS[i % TINTS.length]}`}
                  style={{ animationDelay: `${0.35 + i * 0.13}s` }}
                >
                  {t.trim()}
                </span>
              </span>
            ))}
          </span>
        </p>

        <p className="mt-8 max-w-lg leading-relaxed text-muted">
          Araç çağıran ajanlar, mobil uygulamalar ve arkalarındaki backend&apos;i
          geliştiriyorum. {profile.title}, {profile.location}.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#yapay-zeka"
            className="inline-flex min-h-12 items-center rounded-xl bg-fg px-6 text-sm font-medium text-ink transition hover:opacity-85"
          >
            Yapay zekâ işlerim
          </a>
          <a
            href="#projeler"
            className="inline-flex min-h-12 items-center rounded-xl border border-line px-6 text-sm font-medium text-fg transition hover:border-fg/40"
          >
            Tüm projeler
          </a>
        </div>
        <Social className="mt-8" />
      </div>

      <LatentMap />
    </section>
  );
}
