"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { SplashOverlay } from "@/components/splash-screen";

/** Фазы интро-анимации логотипа:
 *  pending  — до монтирования (SSR / первый кадр)
 *  loading  — показываем заставку с пульсирующим лого
 *  flying   — лого летит из центра в шапку, фон гаснет
 *  settled  — заставки нет, лого статично в шапке */
export type SplashPhase = "pending" | "loading" | "flying" | "settled";

const SESSION_KEY = "bapp.splashSeen";

const SplashContext = createContext<SplashPhase>("pending");

export function useSplashPhase(): SplashPhase {
  return useContext(SplashContext);
}

export function SplashController({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<SplashPhase>("pending");

  useEffect(() => {
    // Заставку показываем только при первой загрузке за сессию
    if (sessionStorage.getItem(SESSION_KEY)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase("settled");
      return;
    }
    setPhase("loading");

    let done = false;
    let flyTimer: ReturnType<typeof setTimeout> | undefined;

    const complete = () => {
      if (done) return;
      done = true;
      sessionStorage.setItem(SESSION_KEY, "1");
      setPhase("flying");
      // По завершении полёта снимаем повышенный z-index шапки
      flyTimer = setTimeout(() => setPhase("settled"), 2100);
    };

    // Минимальное время показа сердцебиения, затем ждём полной загрузки
    const minTimer = setTimeout(() => {
      if (document.readyState === "complete") complete();
      else window.addEventListener("load", complete, { once: true });
    }, 1700);
    // Страховка, если событие load не наступит
    const maxTimer = setTimeout(complete, 4500);

    return () => {
      done = true;
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      if (flyTimer) clearTimeout(flyTimer);
      window.removeEventListener("load", complete);
    };
  }, []);

  return (
    <SplashContext.Provider value={phase}>
      {children}
      <SplashOverlay phase={phase} />
    </SplashContext.Provider>
  );
}
