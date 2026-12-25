import { profile } from "@/data/content";
import BoardingPass from "./BoardingPass";
import Reveal from "./Reveal";
import Social from "./Social";

export default function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-20 pt-12 sm:pt-20 lg:grid-cols-[1fr_auto] lg:gap-16">
      <div className="min-w-0">
        <Reveal>
          <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-7xl">
            {profile.name}
          </h1>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-6 text-lg text-travel sm:text-xl">
            {profile.title}, {profile.location}
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            Yapay zekâ destekli sistemler, mobil uygulamalar ve full-stack web
            üzerine çalışıyorum. Backend ve veritabanı en sevdiğim alan. Kod
            yazmadığım zamanlarda yollardayım.
          </p>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projeler"
              className="rounded-full bg-[#0e7490] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#0b5f76]"
            >
              Projelerime bak
            </a>
            <a
              href="#iletisim"
              className="rounded-full border border-line px-6 py-3 text-sm text-fg transition hover:border-tech hover:text-tech"
            >
              İletişime geç
            </a>
          </div>
          <Social className="mt-8" />
        </Reveal>
      </div>

      <Reveal delay={0.12} className="w-full max-w-sm lg:w-96">
        <BoardingPass />
      </Reveal>
    </section>
  );
}
