import { useEffect, useRef } from "react";

/**
 * Botão magnético: o elemento é atraído suavemente pelo cursor quando ele se aproxima.
 * Usa translate3d via variáveis CSS (--mag-x/--mag-y) e requestAnimationFrame,
 * sem re-renderizar o React. Desligado em toque e com movimento reduzido.
 */
export function useMagnetic<T extends HTMLElement>({ strength = 0.35, max = 10, radius = 70 } = {}) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let frame = 0;
    let tx = 0;
    let ty = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty("--mag-x", `${tx.toFixed(2)}px`);
      el.style.setProperty("--mag-y", `${ty.toFixed(2)}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      // Área de atração: o botão mais uma margem em volta
      const inside = Math.abs(dx) < r.width / 2 + radius && Math.abs(dy) < r.height / 2 + radius;
      const clamp = (v: number) => Math.max(-max, Math.min(max, v));
      const nx = inside ? clamp(dx * strength) : 0;
      const ny = inside ? clamp(dy * strength) : 0;
      if (nx === tx && ny === ty) return;
      tx = nx;
      ty = ny;
      el.dataset["magnet"] = inside ? "on" : "off";
      schedule();
    };
    const reset = () => {
      tx = 0;
      ty = 0;
      el.dataset["magnet"] = "off";
      schedule();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", reset);
    };
  }, [strength, max, radius]);
  return ref;
}
