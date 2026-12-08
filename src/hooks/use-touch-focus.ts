import { useEffect } from "react";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * Calcula o "foco por rolagem" de um card: ativo quando a linha central da tela
 * passa por ele; progress (0 a 1) indica em que altura do card essa linha está.
 */
export function touchFocusState(top: number, height: number, viewport: number) {
  const mid = viewport / 2;
  const progress = height > 0 ? Math.max(0, Math.min(1, (mid - top) / height)) : 0;
  return { active: height > 0 && mid >= top && mid <= top + height, progress };
}

/**
 * Equivalente do hover para telas de toque: como não há cursor, o card que cruza
 * o centro da tela durante a rolagem recebe data-active (realce, filete, zoom) e o
 * brilho dourado (--mx/--my) acompanha a rolagem. Um único listener passivo com
 * requestAnimationFrame cuida de todos os elementos marcados com data-touch-focus.
 * Não roda em dispositivos com mouse nem com movimento reduzido.
 */
export function useTouchFocus() {
  const reduced = useReducedMotion();
  useEffect(() => {
    const touch = window.matchMedia("(hover: none)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const on = touch.matches && !reduced;
      const viewport = window.innerHeight;
      for (const el of document.querySelectorAll<HTMLElement>("[data-touch-focus]")) {
        const r = on ? el.getBoundingClientRect() : null;
        const state =
          r && r.bottom > 0 && r.top < viewport ? touchFocusState(r.top, r.height, viewport) : null;
        if (!state?.active) {
          if (el.hasAttribute("data-active")) el.removeAttribute("data-active");
          continue;
        }
        el.setAttribute("data-active", "true");
        el.style.setProperty("--my", `${(state.progress * 100).toFixed(1)}%`);
        el.style.setProperty("--mx", `${(30 + state.progress * 40).toFixed(1)}%`);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    touch.addEventListener("change", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      touch.removeEventListener("change", schedule);
      for (const el of document.querySelectorAll("[data-active]"))
        el.removeAttribute("data-active");
    };
  }, [reduced]);
}
