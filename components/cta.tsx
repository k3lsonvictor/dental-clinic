import { CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/motion";

export function Cta() {
  return (
    <section className="bg-white pb-16" id="contato">
      <div className="section-shell">
        <FadeUp>
          <div className="relative overflow-hidden rounded-lg border border-border bg-[#ECE8E2] px-6 py-9 md:px-12 lg:px-20">
            <div className="absolute -left-16 bottom-5 h-28 w-56 rounded-[50%] border border-primary/25" />
            <div className="absolute -right-16 top-4 h-28 w-56 rounded-[50%] border border-primary/25" />
            <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
              <span className="grid size-20 place-items-center rounded-full border-2 border-primary text-primary">
                <CalendarCheck aria-hidden="true" size={34} strokeWidth={1.7} />
              </span>
              <div>
                <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
                  Pronto para transformar o seu sorriso?
                </h2>
                <p className="mt-3 max-w-2xl text-lg leading-7 text-[#3F3F3F]">
                  Agende sua avaliação e descubra o melhor plano para conquistar
                  o sorriso dos seus sonhos.
                </p>
              </div>
              <Button asChild size="lg" variant="schedule">
                <a
                  aria-label="Agendar consulta pelo WhatsApp"
                  href="https://wa.me/5585999999999?text=Ol%C3%A1%2C%20quero%20agendar%20uma%20avalia%C3%A7%C3%A3o."
                  rel="noreferrer"
                  target="_blank"
                >
                  Agendar Consulta
                </a>
              </Button>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
