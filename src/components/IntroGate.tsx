"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroScreen from "./IntroScreen";

/**
 * Giriş animasyonunu gösterir, bitince asıl siteyi açar.
 * children sunucuda render edilip buraya prop olarak geliyor —
 * yani sitenin geri kalanı gereksiz yere client bundle'a girmiyor.
 *
 * Animasyon HER tam sayfa yüklemesinde (F5 / yenileme) baştan oynar.
 * (Kullanıcı isteği: her açılışta karşılama animasyonu görünsün.)
 *
 * playing: yalnızca animasyon · reveal: isim yerine süzülürken site belirir · done
 */
export default function IntroGate({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<"playing" | "reveal" | "done">("playing");

  // useCallback: fonksiyonların kimliği sabit kalsın ki
  // IntroScreen içindeki animasyon her render'da baştan başlamasın.
  const reveal = useCallback(() => setPhase("reveal"), []);
  const finish = useCallback(() => setPhase("done"), []);
  const open = phase !== "playing";

  // Animasyon sürerken arka planın kaymasını engelle.
  useEffect(() => {
    document.body.style.overflow = phase === "done" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  return (
    <>
      <AnimatePresence>
        {phase !== "done" && (
          <motion.div key="intro" exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <IntroScreen onReveal={reveal} onDone={finish} />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        data-ready={open}
        data-intro={phase}
        initial={{ opacity: 0 }}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex min-h-full flex-1 flex-col"
      >
        {children}
      </motion.div>
    </>
  );
}
