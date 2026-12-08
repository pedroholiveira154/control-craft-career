import { useEffect, useRef } from "react";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * Botão magnético: o elemento acompanha de leve o cursor apenas enquanto ele está
 * sobre o próprio botão (sem área externa), para nunca invadir os botões vizinhos.
 * Usa translate3d via variáveis CSS (--mag-x/--mag-y) e requestAnimationFrame,
 * sem re-renderizar o React. Desligado em toque e com movimento reduzido.
 */
export function useMagnetic<T extends HTMLElement>({
  strength = 0.15,
  max = 3,
  radius = 0,
} = {}) {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || reduced) return;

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
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2 - tx;
      const cy = r.top + r.height / 2 - ty;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      // Área de atração: só o próprio botão (radius 0 por padrão)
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
      el.style.setProperty("--mag-x", "0px");
      el.style.setProperty("--mag-y", "0px");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", reset);
    };
  }, [strength, max, radius, reduced]);
  return ref;
}
