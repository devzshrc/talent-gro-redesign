import { useLayoutEffect, useRef } from "react";
import { generateUI as generate } from "./transitions/ui-generation.js";
import "./transitions/ui-generation.css";

const seen = new Set<string>();

export function useHeroReveal(audience: string) {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = stage.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!el || seen.has(audience) || motion.matches) return;

    let run: ReturnType<typeof generate> | undefined;
    let stopped = false;
    el.style.opacity = "0";
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      await document.fonts.ready;
      if (stopped) return;
      seen.add(audience);
      el.style.opacity = "";
      run = generate(el, {
        mode: "skeleton",
        staticField: true,
        maxParts: 28,
        duration: 950,
        reveal: "fade-in",
        fadeAt: 400,
        fadeIn: 300,
        keys: 0,
      });
    });
    observer.observe(el);

    function stop() {
      stopped = true;
      observer.disconnect();
      run?.cancel();
      el!.style.opacity = "";
    }
    el.addEventListener("pointerdown", stop);
    el.addEventListener("focusin", stop);
    motion.addEventListener("change", stop);
    window.addEventListener("resize", stop);
    return () => {
      stop();
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("focusin", stop);
      motion.removeEventListener("change", stop);
      window.removeEventListener("resize", stop);
    };
  }, [audience]);
  return stage;
}
