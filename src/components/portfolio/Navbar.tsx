import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/** Navegação fixa com destaque da seção ativa e menu para telas pequenas. */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState<{ x: number; w: number } | null>(null);

  // Indicador compartilhado: desliza até o link ativo (mede posição e largura reais)
  useIsoLayoutEffect(() => {
    const measure = () => {
      const link = listRef.current?.querySelector<HTMLElement>(`a[href="#${active}"]`);
      setBar(link ? { x: link.offsetLeft + 12, w: link.offsetWidth - 24 } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // Observa as seções para saber qual está no centro da tela
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(navItems.some((n) => n.id === en.target.id) ? en.target.id : "");
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    // A abertura e a apresentação também são observadas, para limpar o destaque no topo
    ["inicio", "apresentacao", ...navItems.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled || open ? "border-b border-border bg-background/85 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#inicio" className="font-display text-sm font-semibold tracking-wide text-foreground">
          {profile.shortName}
          <span className="text-primary">.</span>
        </a>
        <ul ref={listRef} className="relative hidden gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "nav-link rounded-md px-3 py-2 text-sm transition-colors hover:text-foreground",
                  active === item.id ? "text-primary" : "text-muted-foreground",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li
            aria-hidden="true"
            className="nav-indicator"
            style={{ transform: `translateX(${bar?.x ?? 0}px)`, width: bar?.w ?? 0, opacity: bar ? 1 : 0 }}
          />
        </ul>
        <button
          type="button"
          className="rounded-md p-2 text-foreground md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-border px-6 py-4 md:hidden">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={cn("block py-3 text-base active:text-primary", active === item.id ? "text-primary" : "text-muted-foreground")}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

/** useLayoutEffect no navegador e useEffect no servidor (evita aviso no SSR). */
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
