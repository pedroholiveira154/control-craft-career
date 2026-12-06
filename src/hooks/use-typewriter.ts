import { useEffect, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * Efeito de digitação: escreve cada expressão letra a letra, pausa, apaga e passa para a próxima.
 * Começa vazio (a primeira expressão também é digitada) após `startMs`.
 * Com "movimento reduzido" ativo, mostra a primeira expressão completa, sem animar.
 * O cleanup limpa o timer, então o Strict Mode não cria timers duplicados.
 */
export function useTypewriter(
  words: readonly string[],
  { typeMs = 75, eraseMs = 38, holdMs = 1800, startMs = 900, enabled = true } = {},
) {
  const [text, setText] = useState("");
  const reduced = useReducedMotion();
  // Chave estável: arrays recriados com o mesmo conteúdo não reiniciam o efeito
  const key = words.join("\u0000");

  useEffect(() => {
    const list = key ? key.split("\u0000") : [];
    if (list.length === 0) return;
    if (reduced) {
      setText(list[0] ?? "");
      return;
    }
    if (!enabled) return;
    setText("");
    let word = 0;
    let size = 0;
    let erasing = false;
    let timer = window.setTimeout(step, startMs);

    function step() {
      const current = list[word] ?? "";
      size += erasing ? -1 : 1;
      setText(current.slice(0, size));
      // Pequena variação no ritmo deixa a digitação mais natural
      let wait = erasing ? eraseMs : typeMs + Math.round((Math.random() - 0.5) * 30);
      if (erasing && size <= 0) {
        erasing = false;
        word = (word + 1) % list.length;
        wait = 380;
      } else if (!erasing && size >= current.length) {
        erasing = true;
        wait = holdMs;
      }
      timer = window.setTimeout(step, wait);
    }
    return () => window.clearTimeout(timer);
  }, [key, typeMs, eraseMs, holdMs, startMs, enabled, reduced]);

  return text;
}
