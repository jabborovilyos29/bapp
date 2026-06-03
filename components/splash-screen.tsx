"use client";

import { AnimatePresence, motion } from "motion/react";
import type { SplashPhase } from "@/lib/splash-context";

export function SplashOverlay({ phase }: { phase: SplashPhase }) {
  const showOverlay = phase === "loading" || phase === "flying";

  return (
    <AnimatePresence>
      {showOverlay && (
        <motion.div
          key="splash-bg"
          className="fixed inset-0 z-100 flex items-center justify-center bg-linear-to-br from-emerald-400 via-emerald-500 to-teal-600"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "flying" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          style={{ pointerEvents: "none" }}
        >
          {/* Лого присутствует только в фазе loading. При переходе в flying
              оно размонтируется здесь и монтируется в шапке с тем же
              layoutId — Motion плавно «перелетает» его на место. */}
          {phase === "loading" && (
            <motion.div
              layoutId="brand-logo"
              className="flex items-center gap-3 text-white"
            >
              <motion.span
                className="text-7xl"
                animate={{ scale: [1, 1.18, 1, 1.12, 1] }}
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                🥬
              </motion.span>
              <span className="text-5xl font-bold tracking-tight">Свежо</span>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
