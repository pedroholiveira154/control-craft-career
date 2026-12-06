import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * Um observer por grupo observa os filhos relevantes, sem ocultar linhas fora da tela
 * prematuramente. O estado oculto só é armado após a criação bem-sucedida do observer.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.classList.contains("reveal-group")
      ? Array.from(el.querySelectorAll<HTMLElement>(".reveal-item, .reveal-line, .edu-line"))
      : [el];
    const show = (target: HTMLElement) => {
      target.dataset["visible"] = "true";
      target.removeAttribute("data-reveal-pending");
      setVisible(true);
    };
    if (reduced || typeof IntersectionObserver === "undefined") {
      targets.forEach(show);
      el.dataset["visible"] = "true";
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
          show(entry.target);
          el.dataset["visible"] = "true";
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -32px 0px" },
    );
    const observeNew = () => {
      const nodes = el.classList.contains("reveal-group")
        ? Array.from(el.querySelectorAll<HTMLElement>(".reveal-item, .reveal-line, .edu-line"))
        : [el];
      nodes.forEach((node) => {
        if (node.dataset["visible"] === "true" || node.dataset["revealPending"] === "true") return;
        observer.observe(node);
        node.dataset["revealPending"] = "true";
      });
    };
    observeNew();
    const mutations = new MutationObserver(observeNew);
    mutations.observe(el, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
      el.querySelectorAll("[data-reveal-pending]").forEach((node) =>
        node.removeAttribute("data-reveal-pending"),
      );
      el.removeAttribute("data-reveal-pending");
    };
  }, [reduced]);
  return { ref, visible };
}
