import { useEffect, useRef } from "react";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * Preenche a linha do tempo conforme a rolagem.
 * Define --progress (0 a 1) no elemento e marca cada item filho com
 * data-reached="true" quando a linha chega até ele. O avanço nunca regride,
 * para que itens já vistos não sejam animados de novo.
 */
export function useTimelineProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.children).filter(
      (c): c is HTMLElement => c instanceof HTMLLIElement,
    );
    const finish = () => {
      el.style.setProperty("--progress", "1");
      items.forEach((li) => (li.dataset["reached"] = "true"));
    };
    if (reduced) return finish();
    el.dataset["timelineReady"] = "true";

    let best = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      if (!rect.height) return;
      const mark = window.innerHeight * 0.65; // altura da tela onde a linha "chega"
      best = Math.max(best, Math.min(1, Math.max(0, (mark - rect.top) / rect.height)));
      el.style.setProperty("--progress", best.toFixed(3));
      const reachedY = rect.top + rect.height * best;
      for (const li of items) {
        if (li.getBoundingClientRect().top + 8 <= reachedY) li.dataset["reached"] = "true";
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(onScroll);
    resize.observe(el);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      el.removeAttribute("data-timeline-ready");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);
  return ref;
}
