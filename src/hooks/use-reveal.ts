import { useEffect, useRef } from "react";

/**
 * Marca o elemento com data-visible="true" quando ele entra na tela.
 * A animação em si fica no CSS (.reveal), o que mantém o JS mínimo
 * e permite desativá-la com prefers-reduced-motion.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset["visible"] = "true";
            observer.disconnect(); // anima apenas uma vez
          }
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}
