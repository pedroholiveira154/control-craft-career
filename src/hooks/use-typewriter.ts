import { useEffect, useState } from "react";

/**
 * Efeito de digitação: escreve cada palavra, faz uma pausa, apaga e passa para a próxima.
 * Com "movimento reduzido" ativo, mostra apenas a primeira palavra, sem animar.
 */
export function useTypewriter(words: string[], { typeMs = 75, eraseMs = 35, holdMs = 1600 } = {}) {
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    if (words.length === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let size = words[0]!.length; // começa com a primeira palavra já escrita
    let erasing = true;
    let timer = window.setTimeout(step, holdMs);

    function step() {
      const current = words[word]!;
      size += erasing ? -1 : 1;
      setText(current.slice(0, size));
      let wait = erasing ? eraseMs : typeMs;
      if (erasing && size === 0) {
        erasing = false;
        word = (word + 1) % words.length;
        wait = 350;
      } else if (!erasing && size === current.length) {
        erasing = true;
        wait = holdMs;
      }
      timer = window.setTimeout(step, wait);
    }
    return () => window.clearTimeout(timer);
  }, [words, typeMs, eraseMs, holdMs]);

  return text;
}
