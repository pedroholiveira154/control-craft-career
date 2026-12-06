import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** Partícula com profundidade: camadas mais próximas são maiores, mais claras e mais rápidas. */
type Dot = { x: number; y: number; z: number; vx: number; vy: number; r: number; phase: number; wobble: number };

const makeDot = (w: number, h: number): Dot => {
  const z = Math.random(); // 0 = fundo, 1 = primeiro plano
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    z,
    vx: (Math.random() - 0.5) * (0.06 + z * 0.14),
    vy: -(0.04 + z * 0.22 + Math.random() * 0.05),
    r: 0.5 + z * 1.8 + Math.random() * 0.4,
    phase: Math.random() * Math.PI * 2,
    wobble: 0.15 + Math.random() * 0.35,
  };
};

/**
 * Fundo de partículas douradas em camadas, lentas e de baixa intensidade.
 * - Densidade proporcional à área, com teto; devicePixelRatio limitado a 2.
 * - ResizeObserver ajusta o canvas sem recriar as partículas existentes.
 * - Pausa fora da tela, com a aba oculta, e não roda com movimento reduzido.
 */
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (reduced) { ctx.clearRect(0, 0, canvas.width, canvas.height); return; }

    const color = getComputedStyle(canvas).color; // dourado vindo do tema
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let frame = 0;
    let visible = true;

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === width && h === height) return;
      // Reposiciona proporcionalmente as partículas existentes
      for (const d of dots) {
        d.x = width ? (d.x / width) * w : d.x;
        d.y = height ? (d.y / height) * h : d.y;
      }
      width = w;
      height = h;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.min(80, Math.round((w * h) / 18000));
      if (dots.length > target) dots = dots.slice(0, target);
      while (dots.length < target) dots.push(makeDot(w, h));
    };

    let previous = 0;
    const draw = (time: number) => {
      const delta = previous ? Math.min((time - previous) / 16.67, 2) : 1;
      previous = time;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      for (const d of dots) {
        // Pequena oscilação lateral muda a direção de forma orgânica
        d.x += (d.vx + Math.sin(time / 2600 + d.phase) * d.wobble * 0.12) * delta;
        d.y += d.vy * delta;
        if (d.y < -6) {
          d.y = height + 6;
          d.x = Math.random() * width;
        }
        if (d.x < -6) d.x = width + 6;
        if (d.x > width + 6) d.x = -6;
        const pulse = 0.5 + 0.5 * Math.sin(time / (1200 + d.z * 900) + d.phase);
        ctx.globalAlpha = (0.08 + d.z * 0.22) * (0.55 + 0.45 * pulse);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    const sync = () => {
      const run = visible && !document.hidden;
      if (run && !frame) frame = requestAnimationFrame(draw);
      if (!run && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
        previous = 0;
      }
    };

    resize();
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      sync();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [reduced]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-primary" />;
}
