import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroMasonry } from "@/components/hero-masonry";
import { FadeUp, MotionDiv, Parallax, SplitReveal } from "@/components/motion";

export function Hero() {
  return (
    <section
      className="premium-bg relative overflow-hidden bg-[linear-gradient(180deg,#F6F3EF_0%,#FFFFFF_100%)] pt-28"
      id="inicio"
    >
      <div className="organic-lines absolute inset-x-0 top-20 h-96 opacity-45" />

      <div className="section-shell grid min-h-125 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative z-10 max-w-2xl pt-28">
          <FadeUp>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Saúde • Estética • Confiança
            </p>
          </FadeUp>
          <h1 className="font-display max-w-180 text-5xl font-light leading-[1.08] text-foreground md:text-4xl lg:text-5xl">
            <SplitReveal delay={0.08}>Cuidando do seu sorriso com</SplitReveal>{" "}
            <SplitReveal className="text-primary" delay={0.28}>
              excelência e propósito.
            </SplitReveal>
          </h1>
          <FadeUp delay={0.16}>
            <p className="mt-7 max-w-xl text-base leading-7 text-secondary md:text-lg">
              Unimos tecnologia de ponta, atendimento humanizado e um olhar
              estético para realçar o que há de melhor em você.
            </p>
          </FadeUp>
          <FadeUp className="mt-9 flex flex-col gap-3 sm:flex-row" delay={0.24}>
            <MotionDiv whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button asChild size="lg" variant="schedule">
                <a href="#contato">Agendar Consulta</a>
              </Button>
            </MotionDiv>
            <MotionDiv whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button asChild size="lg" variant="outline">
                <a href="#tratamentos">
                  Conhecer Tratamentos <ArrowRight aria-hidden="true" size={18} />
                </a>
              </Button>
            </MotionDiv>
          </FadeUp>
        </div>

        <div className="relative min-h-75 lg:min-h-100">
          {/* <MotionDiv
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }}
            className="absolute bottom-24 left-5 z-20 hidden max-w-48 rounded-lg border border-white/80 bg-white/90 p-4 shadow-[0_24px_70px_rgba(29,29,29,0.11)] backdrop-blur md:block"
          >
            <p className="font-display text-3xl leading-none text-primary">+2.500</p>
            <p className="mt-1 text-sm font-semibold leading-5 text-foreground">
              sorrisos transformados
            </p>
          </MotionDiv> */}

          <Parallax offset={22}>
            <MotionDiv
              initial={{ opacity: 0, y: 28, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <HeroMasonry />
            </MotionDiv>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
