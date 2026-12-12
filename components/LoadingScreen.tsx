"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function LoadingScreen() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), reducedMotion ? 150 : 950);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-electric/40 bg-electric/10 shadow-[0_0_35px_rgba(88,101,255,0.35)]">
              <span className="font-display text-xl font-bold tracking-widest text-white">NRK</span>
              <span className="absolute -inset-1 animate-ping rounded-2xl border border-cyan/30" />
            </div>
            <p className="font-mono text-xs tracking-[0.35em] text-softgrey">
              INITIALIZING EXPERIENCE
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

