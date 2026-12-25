"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/data/content";

/* Zaman çizelgesi (ms). Açılışı hızlandırmak ya da uzatmak için burayı değiştir. */
const T = {
  denoise: 2000, // gürültü → isim
  hold: 450, // isim ekranın ortasında bekler
  settle: 900, // isim girişteki yerine süzülür
};

type Dot = { x: number; y: number; nx: number; ny: number; color: string; size: number; order: number };

/** Ortalaması 0, standart sapması 1 olan rastgele sayı (Box-Muller). */
function gauss() {
  return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
}

/** Başlıktaki kelimeleri ekrandaki gerçek yerleriyle bir tuvale çizip noktalara ayırır. */
function sampleName(h1: HTMLElement, box: DOMRect, scale: number, count: number) {
  const style = getComputedStyle(h1);
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(box.width * scale);
  canvas.height = Math.ceil(box.height * scale);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const node = h1.firstChild;
  if (!ctx || !node?.textContent) return [];

  ctx.scale(scale, scale);
  ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  if ("letterSpacing" in ctx) ctx.letterSpacing = style.letterSpacing;
  const ascent = ctx.measureText("Y").fontBoundingBoxAscent;

  for (const m of node.textContent.matchAll(/\S+/g)) {
    const range = document.createRange();
    range.setStart(node, m.index);
    range.setEnd(node, m.index + m[0].length);
    const r = range.getBoundingClientRect();
    ctx.fillText(m[0], r.left - box.left, r.top - box.top + ascent);
  }

  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const filled: number[] = [];
  for (let i = 0; i < width * height; i++) if (data[i * 4 + 3] > 128) filled.push(i);
  if (!filled.length) return [];
  return Array.from({ length: count }, () => {
    const i = filled[Math.floor(Math.random() * filled.length)];
    return { x: (i % width) + Math.random(), y: Math.floor(i / width) + Math.random() };
  });
}

/**
 * Açılış: difüzyon modellerindeki gibi gürültüden isme.
 * Renkler CSS değişkenlerinden okunduğu için açık ve koyu temaya kendiliğinden uyar.
 */
export default function IntroScreen({
  onReveal,
  onDone,
}: {
  /** İsim yerine süzülmeye başladı: site arkada belirebilir. */
  onReveal: () => void;
  onDone: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nameRef = useRef<HTMLParagraphElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const name = nameRef.current;
    const backdrop = backdropRef.current;
    const h1 = document.getElementById("hero-name");
    let frame = 0;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") onDone();
    };
    window.addEventListener("keydown", onKey);

    // Pencere genişliği değişirse ölçüler geçersiz kalır: doğrudan siteye geç.
    // (Yükseklik sayılmaz; mobilde adres çubuğu onu sürekli değiştirir.)
    const startWidth = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== startWidth) onDone();
    };
    window.addEventListener("resize", onResize);

    async function play() {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const ctx = canvas?.getContext("2d");
      if (reduced || !canvas || !ctx || !name || !backdrop || !h1) return onDone();

      // Yazı tipi gecikirse en fazla 1 saniye bekle.
      await Promise.race([document.fonts.ready, wait(1000)]);
      if (cancelled) return;

      const W = window.innerWidth;
      const H = window.innerHeight;
      const box = h1.getBoundingClientRect();
      const text = document.createRange();
      text.selectNodeContents(h1);
      const textWidth = text.getBoundingClientRect().width;
      const scale = Math.min((W * 0.86) / textWidth, 1.8);
      const left = (W - textWidth * scale) / 2;
      const top = (H - box.height * scale) / 2;

      Object.assign(name.style, {
        left: `${box.left}px`,
        top: `${box.top}px`,
        width: `${box.width}px`,
      });
      const centred = `translate(${left - box.left}px, ${top - box.top}px) scale(${scale})`;
      name.style.transform = centred;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const css = getComputedStyle(document.documentElement);
      const [fg, tech, travel] = ["--fg", "--tech", "--travel"].map((v) =>
        css.getPropertyValue(v).trim(),
      );
      const lineHeight = parseFloat(getComputedStyle(h1).lineHeight) || box.height;
      const lines = Math.max(1, Math.round(box.height / lineHeight));
      const count = W < 640 ? 4500 : 11000;
      const dots: Dot[] = sampleName(h1, box, scale, count).map((p, i) => ({
        x: left + p.x,
        y: top + p.y,
        nx: W / 2 + gauss() * W * 0.32,
        ny: H / 2 + gauss() * H * 0.32,
        color: i % 3 === 0 ? tech : i % 3 === 1 ? travel : fg,
        size: (W < 640 ? 1.2 : 1.6) + Math.random() * 1.4,
        // Okuma sırası (0-1): ad soldan sağa, satır satır belirir.
        order: (Math.floor((p.y / (box.height * scale)) * lines) + p.x / (textWidth * scale)) / lines,
      }));
      // Aynı renkler art arda çizilsin; fillStyle her noktada değişmesin.
      dots.sort((a, b) => a.color.localeCompare(b.color));

      await new Promise<void>((resolve) => {
        const start = performance.now();
        const draw = (now: number) => {
          const t = Math.min((now - start) / T.denoise, 1);
          // Difüzyonun ileri denklemi: x = √ᾱ·x₀ + √(1−ᾱ)·ε. ᾱ burada 0'dan 1'e gidiyor.
          // Her nokta kendi sırası gelince gürültüden ayrılır.
          const cooling = 1 + 0.12 * (1 - t); // bekleyen gürültü yavaşça toplanır
          const cx = W / 2;
          const cy = H / 2;

          ctx.clearRect(0, 0, W, H);
          ctx.globalAlpha = Math.min(1, t * 8);
          let last = "";
          for (const d of dots) {
            if (d.color !== last) ctx.fillStyle = last = d.color;
            const s = Math.min(Math.max((t - d.order * 0.5) / 0.5, 0), 1);
            const alpha = 1 - (1 - s) ** 3;
            const signal = Math.sqrt(alpha);
            const noise = Math.sqrt(1 - alpha) * cooling;
            ctx.fillRect(
              cx + signal * (d.x - cx) + noise * (d.nx - cx),
              cy + signal * (d.y - cy) + noise * (d.ny - cy),
              d.size,
              d.size,
            );
          }
          if (t < 1 && !cancelled) frame = requestAnimationFrame(draw);
          else resolve();
        };
        frame = requestAnimationFrame(draw);
      });
      if (cancelled) return;

      // Noktalar yerini net yazıya bırakır.
      name.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, fill: "forwards" });
      canvas.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: "forwards" });
      await wait(T.hold);
      if (cancelled) return;

      // Sayfa aşağıdan açıldıysa (#projeler gibi) başlık ekranda değil: yalnızca sol.
      if (box.bottom < 0 || box.top > H) return onDone();

      name.animate([{ transform: centred }, { transform: "none" }], {
        duration: T.settle,
        easing: "cubic-bezier(0.65, 0, 0.15, 1)",
        fill: "forwards",
      });
      // Site, isim yerine yaklaşınca belirir; yolda metnin üstünden geçmez.
      await wait(T.settle * 0.55);
      if (cancelled) return;
      onReveal();
      backdrop.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" });
      await wait(T.settle * 0.45);
      if (!cancelled) onDone();
    }

    play();
    // Sekme arka plandaysa çizim durur; site hiçbir koşulda kapalı kalmasın.
    timers.push(setTimeout(onDone, 7000));

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [onReveal, onDone]);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div ref={backdropRef} className="absolute inset-0 bg-ink" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
      {/* Hero'daki h1 ile aynı sınıflar: süzülme bitince birebir üst üste gelir. */}
      <p
        ref={nameRef}
        aria-hidden
        className="absolute origin-top-left font-display text-5xl font-bold leading-[0.95] tracking-tight text-fg opacity-0 sm:text-7xl"
      >
        {profile.name}
      </p>
      <button
        type="button"
        onClick={onDone}
        className="absolute bottom-6 right-6 min-h-11 rounded-xl border border-line bg-surface px-5 text-sm text-muted transition hover:border-fg/40 hover:text-fg"
      >
        Geç
      </button>
    </div>
  );
}
