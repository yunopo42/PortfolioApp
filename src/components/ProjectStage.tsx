import Image from "next/image";
import type { Project } from "@/data/content";

function Browser({ src, name, sizes }: { src: string; name: string; sizes: string }) {
  return (
    <div className="overflow-hidden rounded-t-xl bg-white shadow-2xl shadow-black/40">
      <div className="flex h-6 items-center gap-1.5 bg-[#e6e8ec] px-3" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-[#b4bac4]" />
        <span className="h-2 w-2 rounded-full bg-[#b4bac4]" />
        <span className="h-2 w-2 rounded-full bg-[#b4bac4]" />
      </div>
      <Image
        src={src}
        alt={`${name} arayüzü`}
        width={1400}
        height={745}
        sizes={sizes}
        className="h-auto w-full"
      />
    </div>
  );
}

function Phone({ src, name, className = "" }: { src: string; name: string; className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-[11%/5%] border-[3px] sm:border-[5px] border-[#10141a] bg-[#10141a] shadow-2xl shadow-black/40 ${className}`}
    >
      <Image
        src={src}
        alt={`${name} mobil ekranı`}
        width={560}
        height={1247}
        sizes="240px"
        className="h-auto w-full rounded-[8%/3.6%]"
      />
    </div>
  );
}

/** Ekran görüntüsü olmayan şerit tespiti projesi için temsili çizim. */
function LaneDrawing() {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="Şerit tespitini anlatan temsili çizim"
    >
      <rect y="120" width="400" height="180" fill="#343a43" />
      <polygon points="188,120 212,120 330,300 70,300" fill="#22d3ee" opacity="0.22" />
      <path d="M188 120 70 300M212 120 330 300" stroke="#22d3ee" strokeWidth="4" />
      <path d="M200 128v10M200 152v18M200 190v28M200 242v40" stroke="#f8fafc" strokeWidth="4" />
      <path d="M0 120h400" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 6" />
    </svg>
  );
}

/** Projenin kendi renginde bir zemin üzerinde gerçek ekran görüntüleri. */
export default function ProjectStage({ p, lead = false }: { p: Project; lead?: boolean }) {
  const [first, second] = p.phones ?? [];

  return (
    <div
      className={`relative overflow-hidden ${
        lead ? "aspect-[4/3] sm:aspect-[2/1]" : "aspect-[4/3]"
      }`}
      style={{ backgroundColor: p.accent }}
    >
      {p.web && (
        <div
          className={`absolute transition-transform duration-500 group-hover:-translate-y-1.5 ${
            lead ? "left-[5%] top-[12%] w-[88%] sm:w-[80%]" : "left-[8%] top-[14%] w-[110%]"
          }`}
        >
          <Browser
            src={p.web}
            name={p.name}
            sizes={lead ? "(min-width: 1152px) 900px, 88vw" : "(min-width: 640px) 600px, 110vw"}
          />
        </div>
      )}

      {p.web && first && (
        <Phone
          src={first}
          name={p.name}
          className="absolute right-[5%] top-[24%] w-[30%] transition-transform duration-500 group-hover:-translate-y-3 sm:top-[16%] sm:w-[22%]"
        />
      )}

      {!p.web && first && (
        <>
          <Phone
            src={first}
            name={p.name}
            className="absolute left-[12%] top-[10%] w-[36%] transition-transform duration-500 group-hover:-translate-y-2"
          />
          {second && (
            <Phone
              src={second}
              name={p.name}
              className="absolute right-[12%] top-[24%] w-[36%] transition-transform duration-500 group-hover:-translate-y-4"
            />
          )}
        </>
      )}

      {!p.web && !first && <LaneDrawing />}
    </div>
  );
}
