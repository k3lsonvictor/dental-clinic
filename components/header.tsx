"use client";

import { Menu, SmilePlus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "A Clínica", href: "#clinica" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-transparent transition",
        scrolled && "border-border/80 bg-[#F6F3EF]/92 shadow-sm backdrop-blur-xl",
      )}
    >
      <div className="section-shell flex h-20 items-center justify-between gap-4">
        <a
          aria-label="Sorriso e Cuidado - ir para o início"
          className="flex items-center gap-3"
          href="#inicio"
        >
          <span className="grid size-10 place-items-center rounded-full border border-primary/25 text-primary">
            <SmilePlus aria-hidden="true" size={25} strokeWidth={1.7} />
          </span>
          <span className="leading-tight">
            <strong className="block text-sm font-bold text-primary">
              Sorriso e Cuidado
            </strong>
            <span className="block text-xs text-primary-dark">
              Clínica Odontológica
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 text-sm font-semibold text-[#3F3F3F] lg:flex"
        >
          {navItems.map((item) => (
            <a
              className="relative py-2 transition hover:text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition hover:after:scale-x-100"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild variant="schedule">
            <a href="#contato">Agendar Consulta</a>
          </Button>
        </div>

        <button
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="grid size-11 place-items-center rounded-full border border-border bg-white text-foreground lg:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-border bg-[#F6F3EF] px-4 pb-5 lg:hidden">
          <nav aria-label="Navegação mobile" className="mx-auto grid max-w-xl gap-2 pt-3">
            {navItems.map((item) => (
              <a
                className="rounded-full px-4 py-3 text-sm font-semibold hover:bg-white"
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button asChild className="mt-2" variant="schedule">
              <a href="#contato" onClick={() => setOpen(false)}>
                Agendar Consulta
              </a>
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
