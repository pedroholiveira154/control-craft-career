import { useCallback, type PointerEvent } from "react";

/**
 * Inclinação 3D sutil e brilho que acompanha o cursor.
 * Só reage a mouse/caneta: em toque, o card permanece estável.
 */
export function usePointerTilt(maxDeg = 4) {
  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch") return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      el.style.setProperty("--ry", `${(x - 0.5) * maxDeg * 2}deg`);
      el.style.setProperty("--rx", `${(0.5 - y) * maxDeg * 2}deg`);
    },
    [maxDeg],
  );
  const onPointerLeave = useCallback((e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  }, []);
  return { onPointerMove, onPointerLeave };
}
