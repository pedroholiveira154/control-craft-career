import { useCallback, useEffect, useRef, type PointerEvent } from "react";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * Inclinação 3D sutil e brilho que acompanha o cursor.
 * As atualizações passam por requestAnimationFrame e escrevem só variáveis CSS
 * (nenhum estado React muda a cada movimento). Em toque, o card permanece estável.
 */
export function usePointerTilt(maxDeg = 4) {
  const frame = useRef(0);
  const reduced = useReducedMotion();
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (
        e.pointerType !== "mouse" ||
        reduced ||
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches
      )
        return;
      const el = e.currentTarget;
      const { clientX, clientY } = e;
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const x = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
        const y = Math.max(0, Math.min(1, (clientY - r.top) / r.height));
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
        el.style.setProperty("--ry", `${((x - 0.5) * maxDeg * 2).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${((0.5 - y) * maxDeg * 2).toFixed(2)}deg`);
      });
    },
    [maxDeg, reduced],
  );
  const onPointerLeave = useCallback((e: PointerEvent<HTMLElement>) => {
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = 0;
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  }, []);
  return { onPointerMove, onPointerLeave };
}
