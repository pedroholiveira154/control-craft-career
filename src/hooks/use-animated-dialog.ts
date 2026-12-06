import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

/** Mantém o conteúdo durante a saída; o diálogo nativo conserva o foco até fechar. */
export function useAnimatedDialog<T>(value: T | null, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  const [content, setContent] = useState<T | null>(value);
  const reduced = useReducedMotion();
  const closing = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const callback = useRef(onClose);
  callback.current = onClose;
  const close = useCallback(() => {
    const dialog = ref.current;
    if (!dialog?.open || closing.current) return;
    closing.current = true;
    const finish = () => {
      closing.current = false;
      dialog.removeAttribute("data-closing");
      dialog.close();
      setContent(null);
      callback.current();
    };
    if (reduced) return finish();
    dialog.dataset["closing"] = "true";
    timer.current = setTimeout(finish, 220);
  }, [reduced]);
  useEffect(() => {
    if (value) {
      if (timer.current) clearTimeout(timer.current);
      closing.current = false;
      ref.current?.removeAttribute("data-closing");
      setContent(value);
    } else if (ref.current?.open) close();
  }, [value, close]);
  useEffect(() => {
    if (content && !ref.current?.open) ref.current?.showModal();
  }, [content]);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return { ref, content, close };
}
