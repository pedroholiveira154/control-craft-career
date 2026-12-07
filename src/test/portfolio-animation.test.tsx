import { StrictMode, useLayoutEffect, type ReactNode } from "react";
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useTypewriter } from "@/hooks/use-typewriter";
import { useReveal } from "@/hooks/use-reveal";
import { usePointerTilt } from "@/hooks/use-pointer-tilt";

const wrapper = ({ children }: { children: ReactNode }) => <StrictMode>{children}</StrictMode>;

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Ciclo de vida das animações", () => {
  it("digita a primeira expressão desde o primeiro caractere e limpa o timer no Strict Mode", () => {
    const { result, unmount } = renderHook(
      () => useTypewriter(["TI", "Engenharia"], { startMs: 600, typeMs: 75, holdMs: 1800 }),
      { wrapper },
    );
    expect(result.current).toBe("");
    act(() => vi.advanceTimersByTime(600));
    expect(result.current).toBe("T");
    act(() => vi.advanceTimersByTime(100));
    expect(result.current).toBe("TI");
    act(() => vi.advanceTimersByTime(1800));
    expect(result.current).toBe("T");
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("não começa antes de a apresentação aparecer e não reinicia com array equivalente", () => {
    const { result, rerender } = renderHook(
      ({ enabled }) => useTypewriter(["TI"], { enabled, startMs: 100 }),
      { initialProps: { enabled: false } },
    );
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current).toBe("");
    rerender({ enabled: true });
    act(() => vi.advanceTimersByTime(100));
    expect(result.current).toBe("T");
    rerender({ enabled: true });
    expect(result.current).toBe("T");
  });

  it("mostra expressão completa sem timers quando há movimento reduzido", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query) =>
        ({
          matches: true,
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }) as unknown as MediaQueryList,
    );
    const { result } = renderHook(() => useTypewriter(["Engenharia"]));
    expect(result.current).toBe("Engenharia");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("mantém conteúdo acessível quando IntersectionObserver não existe", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    const element = document.createElement("div");
    const { result } = renderHook(() => {
      const reveal = useReveal<HTMLDivElement>();
      useLayoutEffect(() => {
        reveal.ref.current = element;
      }, [reveal.ref]);
      return reveal;
    });
    expect(result.current.visible).toBe(true);
    expect(element.dataset["visible"]).toBe("true");
  });

  it("inclinação limpa o frame pendente ao desmontar", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query) =>
        ({
          matches: query.includes("pointer: fine"),
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }) as unknown as MediaQueryList,
    );
    const { result, unmount } = renderHook(() => usePointerTilt());
    const el = document.createElement("div");
    act(() =>
      result.current.onPointerMove({
        pointerType: "mouse",
        currentTarget: el,
        clientX: 20,
        clientY: 30,
      } as unknown as Parameters<typeof result.current.onPointerMove>[0]),
    );
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
