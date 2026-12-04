import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; vx: number; vy: number; r: number; phase: number };

/**
 * Fundo de partículas douradas, lentas e de baixa intensidade.
 * O desenho pausa quando a seção sai da tela ou a aba fica oculta, e não
 * roda quando o visitante prefere movimento reduzido.
 */
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const color = getComputedStyle(canvas).color; // dourado vindo do tema
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let frame = 0;
    let visible = true;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Quantidade proporcional à área, com teto para preservar o desempenho
      const count = Math.min(70, Math.round((width * height) / 22000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.05 - Math.random() * 0.15,
        r: 0.6 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -4) d.y = height + 4;
        if (d.x < -4) d.x = width + 4;
        if (d.x > width + 4) d.x = -4;
        ctx.globalAlpha = 0.12 + 0.22 * (0.5 + 0.5 * Math.sin(time / 1400 + d.phase));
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
      }
    };

    resize();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      sync();
    });
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-primary" />;
}
