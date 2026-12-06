import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Navegação fixa com destaque da seção ativa e menu para telas pequenas. */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState<{ x: number; w: number } | null>(null);

  // Indicador compartilhado: desliza até o link ativo (mede posição e largura reais)
  useEffect(() => {
    const measure = () => {
      const link = listRef.current?.querySelector<HTMLElement>(`a[href="#${active}"]`);
      setBar(link ? { x: link.offsetLeft + 12, w: link.offsetWidth - 24 } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  useEffect(() => {
    let frame = 0;
    const sections = ["inicio", "apresentacao", ...navItems.map((n) => n.id)]
      .map((id) => document.getElementById(id))
      .filter((el) => el !== null);
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const current = sections.filter((el) => el.getBoundingClientRect().top <= 96).at(-1);
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(
        atEnd ? "contato" : navItems.some((n) => n.id === current?.id) ? (current?.id ?? "") : "",
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled || open
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <a
          href="#inicio"
          className="font-display text-sm font-semibold tracking-wide text-foreground"
        >
          {profile.shortName}
          <span className="text-primary">.</span>
        </a>
        <ul ref={listRef} className="relative hidden gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "nav-link inline-block rounded-md px-3 py-2 text-sm transition-colors hover:text-foreground",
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
            style={{
              transform: `translateX(${bar?.x ?? 0}px)`,
              width: bar?.w ?? 0,
              opacity: bar ? 1 : 0,
            }}
          />
        </ul>
        <Button
          variant="ghost"
          size="icon"
          type="button"
          className="rounded-md p-2 text-foreground lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </nav>
      {open && (
        <ul className="border-t border-border px-6 py-4 lg:hidden">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "block py-3 text-base active:text-primary",
                  active === item.id ? "text-primary" : "text-muted-foreground",
                )}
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
