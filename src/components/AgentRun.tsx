"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const CALLS = [
  { tool: "search_products", arg: "“C 16 Sigorta”", result: "Otomatik sigorta C16 1 kutup (SGR-C16)" },
  { tool: "list_warehouses", arg: "", result: "Ostim Depo" },
  { tool: "propose_stock_out", arg: "SGR-C16, 2 adet", result: "Öneri hazır, onay bekliyor" },
];

const show = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.6 },
  transition: { duration: 0.35, delay },
});

/** Ambarcı ajanının bir turu. Son adımı, gerçekte olduğu gibi, insan veriyor. */
export default function AgentRun() {
  const [approved, setApproved] = useState(false);

  return (
    <div className="rounded-2xl bg-[#0f1b3d] p-5 text-white sm:p-7">
      <motion.p {...show(0)} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#2f55d4] px-4 py-3 text-sm">
        Ostim Depodan 2 tane C 16 Sigorta çıkışı yap
      </motion.p>

      <ol className="mt-6 space-y-4 border-l border-white/20 pl-5">
        {CALLS.map((c, i) => (
          <motion.li key={c.tool} {...show(0.25 + i * 0.3)} className="relative">
            <span className="absolute -left-[23px] top-1.5 h-[5px] w-[5px] rounded-full bg-white" aria-hidden />
            <p className="break-words font-mono text-[13px] text-[#9db8ff]">
              {c.tool}({c.arg})
            </p>
            <p className="mt-0.5 text-sm text-white/85">{c.result}</p>
          </motion.li>
        ))}
      </ol>

      <motion.div {...show(1.2)} className="mt-6 rounded-xl bg-white p-4 text-[#0f1720]">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-sm font-medium">Ostim Depo stoku</p>
          <p className="font-display text-3xl font-bold tabular-nums" aria-live="polite">
            {approved ? 22 : 24}
          </p>
        </div>
        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="text-xs leading-relaxed text-[#5b6773]">
            {approved
              ? "Stok sen onaylayınca değişti."
              : "Ajan burada durur. Stoğu değiştiren bir aracı yok."}
          </p>
          <button
            type="button"
            onClick={() => setApproved((v) => !v)}
            className="min-h-11 shrink-0 rounded-lg bg-[#1e3a8a] px-5 text-sm font-medium text-white transition hover:bg-[#172f73]"
          >
            {approved ? "Başa al" : "Onayla"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
