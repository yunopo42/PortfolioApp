import AgentRun from "./AgentRun";
import LinkButton from "./LinkButton";
import ModelScores from "./ModelScores";
import Reveal from "./Reveal";
import Section from "./Section";
import TechList from "./TechList";

// Kaynak: AmbarciApp/docs/degerlendirme.md, chat-v4, dondurulmuş test kümesi (22 Aralık 2026)
const EVAL = [
  { value: "39/40", label: "test mesajı doğru" },
  { value: "0", label: "izinsiz stok değişikliği" },
  { value: "6,9 sn", label: "medyan yanıt süresi" },
  { value: "0,0007 $", label: "mesaj başına maliyet" },
];

export default function AiWork() {
  return (
    <Section id="yapay-zeka" index="02" title="Yapay zekâ">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Öneren ama kendi başına karar vermeyen bir ajan
          </h3>
          <p className="mt-4 leading-relaxed text-muted">
            Ambarcı&apos;nın asistanı Claude API ile çalışıyor. Ürünü ve depoyu
            araçlarla buluyor, işlemi hazırlıyor, sonra insanı bekliyor. Her
            sürümünü sabit bir test kümesiyle ölçüyorum.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5">
            {EVAL.map((e) => (
              <div key={e.label} className="flex flex-col-reverse">
                <dt className="text-xs text-muted">{e.label}</dt>
                <dd className="font-display text-2xl font-semibold text-fg">{e.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <TechList items={["Claude API", "NestJS", "TypeScript", "Zod", "PostgreSQL"]} />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href="https://ambarci-app.vercel.app" label="Canlı panel" context="Ambarcı" />
            <LinkButton href="https://github.com/yunopo42/AmbarciApp" label="Kaynak kod" context="Ambarcı" />
          </div>
        </Reveal>
        <AgentRun />
      </div>

      <Reveal className="mt-16">
        <div className="grid gap-8 rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-2 lg:gap-14">
          <ModelScores />
          <div className="flex flex-col">
            <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              TÜBİTAK&apos;ın dil modelini kendi bilgisayarımda sınadım
            </h3>
            <p className="mt-4 leading-relaxed text-muted">
              Bilge-embedding-1B&apos;yi üç çok dilli modelle arama, sınıflandırma,
              kümeleme ve hızda karşılaştırdım. Anlamsal benzerlikte önde, ama
              e5 ve BGE-m3 ondan 2,6 kat hızlı. Bağımsız bir çalışma; kod, veri
              ve sonuçlar açık.
            </p>
            <div className="mt-6">
              <TechList items={["Python", "PyTorch", "Hugging Face", "Scikit-learn"]} />
            </div>
            <div className="mt-6 flex flex-wrap gap-3 lg:mt-auto lg:pt-6">
              <LinkButton
                href="https://medium.com/@yunusemreatmaz/t%C3%BCbi%CC%87tak%C4%B1n-bilge-embedding-1b-modelini-kendi-bilgisayar%C4%B1mda-test-ettim-6177350f01c6"
                label="Yazıyı oku"
                context="Bilge modeli testi"
              />
              <LinkButton
                href="https://github.com/yunopo42/bilge-embedding-1b-degerlendirme"
                label="Kod ve sonuçlar"
                context="Bilge modeli testi"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
