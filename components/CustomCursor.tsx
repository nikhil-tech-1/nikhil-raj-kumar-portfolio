"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [isTouch, setIsTouch] = useState(true);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    setMounted(true);
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setIsTouch(coarse);
    if (coarse || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, input, textarea, select, [data-interactive='true']")
      );
      setHovered(interactive);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion]);

  if (!mounted || isTouch || reducedMotion) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(88,101,255,0.45) 0%, rgba(168,85,247,0.25) 45%, transparent 70%)",
        }}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: "spring", stiffness: 120, damping: 24, mass: 0.4 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[95] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/80 mix-blend-screen"
        animate={{
          x: pos.x,
          y: pos.y,
          width: hovered ? 44 : 26,
          height: hovered ? 44 : 26,
          borderColor: hovered ? "#00E5FF" : "rgba(88, 101, 255, 0.85)",
          backgroundColor: hovered ? "rgba(0, 229, 255, 0.12)" : "transparent",
        }}
        transition={{ type: "spring", stiffness: 450, damping: 28 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[96] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan"
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: "spring", stiffness: 900, damping: 35 }}
      />
    </>
  );
}

