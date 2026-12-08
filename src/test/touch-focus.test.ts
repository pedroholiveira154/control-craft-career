import { describe, expect, it } from "vitest";
import { touchFocusState } from "@/hooks/use-touch-focus";

describe("Foco por rolagem em telas de toque", () => {
  it("ativa só o card que cruza o centro da tela", () => {
    // Tela de 800px: centro em 400
    expect(touchFocusState(300, 200, 800).active).toBe(true);
    expect(touchFocusState(450, 200, 800).active).toBe(false);
    expect(touchFocusState(100, 200, 800).active).toBe(false);
  });

  it("informa a posição do brilho entre 0 e 1 e ignora elementos sem altura", () => {
    expect(touchFocusState(300, 200, 800).progress).toBe(0.5);
    expect(touchFocusState(900, 200, 800).progress).toBe(0);
    expect(touchFocusState(-500, 200, 800).progress).toBe(1);
    expect(touchFocusState(400, 0, 800).active).toBe(false);
  });
});
