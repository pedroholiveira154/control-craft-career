import { useCallback, useRef, type PointerEvent } from "react";

/**
 * Inclinação 3D sutil e brilho que acompanha o cursor.
 * As atualizações passam por requestAnimationFrame e escrevem só variáveis CSS
 * (nenhum estado React muda a cada movimento). Em toque, o card permanece estável.
 */
export function usePointerTilt(maxDeg = 4) {
  const frame = useRef(0);
  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch") return;
      const el = e.currentTarget;
      const { clientX, clientY } = e;
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        const r = el.getBoundingClientRect();
        const x = (clientX - r.left) / r.width;
        const y = (clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
        el.style.setProperty("--ry", `${((x - 0.5) * maxDeg * 2).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${((0.5 - y) * maxDeg * 2).toFixed(2)}deg`);
      });
    },
    [maxDeg],
  );
  const onPointerLeave = useCallback((e: PointerEvent<HTMLElement>) => {
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = 0;
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  }, []);
  return { onPointerMove, onPointerLeave };
}
