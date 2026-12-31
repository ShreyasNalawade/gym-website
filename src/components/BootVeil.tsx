"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { stageStore } from "@/lib/stageStore";

export function BootVeil() {
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let val = 0;
    const interval = setInterval(() => {
      val += stageStore.state.booted ? 18 : 9;
      if (val >= 100) {
        val = 100;
        setPercent(100);
        clearInterval(interval);
        setTimeout(() => setDone(true), 220);
      } else {
        setPercent(val);
      }
    }, 45);

    const safety = setTimeout(() => {
      setPercent(100);
      setDone(true);
    }, 1250);

    return () => {
      clearInterval(interval);
      clearTimeout(safety);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#080605] text-[#f2ece4]"
        >
          <div className="flex flex-col items-center gap-5">
            <span className="font-hud text-[10px] tracking-[0.38em] text-[#c99b66]">
              KRONOS // BIO-KINETIC ENGINE
            </span>
            <h2 className="font-editorial text-4xl md:text-5xl tracking-[0.38em] font-light">
              KRONOS
            </h2>
            <div className="mt-2 h-[1px] w-48 overflow-hidden bg-[#f2ece4]/15">
              <div
                className="h-full bg-gradient-to-r from-[#c99b66] to-[#ff542b] transition-all duration-150"
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="font-hud text-[11px] tracking-[0.28em] text-[#a69c92]">
              CALIBRATING STAGE · {String(percent).padStart(2, "0")}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
