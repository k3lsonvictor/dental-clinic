import { Instagram, Mail, MapPin, Phone, SmilePlus } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#F6F3EF] py-10">
      <div className="section-shell grid gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <a
            aria-label="Sorriso e Cuidado - início"
            className="inline-flex items-center gap-3"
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
          <p className="mt-5 max-w-sm text-sm leading-6 text-secondary">
            Odontologia estética, restauradora e preventiva com tecnologia,
            precisão e cuidado humano.
          </p>
        </div>
        <address className="not-italic text-sm leading-7 text-secondary">
          <strong className="mb-2 block text-foreground">Contato</strong>
          <a className="flex items-center gap-2 hover:text-primary" href="tel:+5585999999999">
            <Phone aria-hidden="true" size={16} /> (85) 99999-9999
          </a>
          <a
            className="flex items-center gap-2 hover:text-primary"
            href="mailto:contato@sorrisoecuidado.com.br"
          >
            <Mail aria-hidden="true" size={16} /> contato@sorrisoecuidado.com.br
          </a>
        </address>
        <div className="text-sm leading-7 text-secondary">
          <strong className="mb-2 block text-foreground">Clínica</strong>
          <p className="flex items-center gap-2">
            <MapPin aria-hidden="true" size={16} /> Av. Beira Mar, 1200 -
            Fortaleza, CE
          </p>
          <a
            aria-label="Instagram da clínica"
            className="mt-1 inline-flex items-center gap-2 hover:text-primary"
            href="https://instagram.com"
            rel="noreferrer"
            target="_blank"
          >
            <Instagram aria-hidden="true" size={16} /> @sorrisoecuidado
          </a>
        </div>
      </div>
      <div className="section-shell mt-8 border-t border-border pt-6 text-xs text-secondary">
        © 2026 Sorriso e Cuidado. Todos os direitos reservados.
      </div>
    </footer>
  );
}
