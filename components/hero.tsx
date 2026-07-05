import Image from "next/image";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp, MotionDiv } from "@/components/motion";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(180deg,#F6F3EF_0%,#FFFFFF_100%)] pt-0"
      id="inicio"
    >
      <div className="section-shell grid min-h-125 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative z-10 max-w-2xl pt-28">
          <FadeUp>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Saúde • Estética • Confiança
            </p>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 className="font-display max-w-180 text-5xl font-light leading-[1.08] text-foreground md:text-4xl lg:text-5xl">
              Cuidando do seu sorriso com{" "}
              <span className="text-primary">excelência e propósito.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="mt-7 max-w-xl text-base leading-7 text-secondary md:text-lg">
              Unimos tecnologia de ponta, atendimento humanizado e um olhar
              estético para realçar o que há de melhor em você.
            </p>
          </FadeUp>
          <FadeUp className="mt-9 flex flex-col gap-3 sm:flex-row" delay={0.24}>
            <Button asChild size="lg" variant="schedule">
              <a href="#contato">Agendar Consulta</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#tratamentos">
                Conhecer Tratamentos <ArrowRight aria-hidden="true" size={18} />
              </a>
            </Button>
          </FadeUp>
        </div>

        <div className="relative min-h-75 lg:min-h-100">
          {/* <MotionDiv
            animate={{
              y: [0, -3, 0],
              rotate: [0, 0.5, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="absolute left-0 top-10 z-10 hidden rounded-full border border-border bg-white/90 px-4 py-3 text-sm font-semibold shadow-[0_18px_55px_rgba(29,29,29,0.08)] backdrop-blur md:flex"
          >
            <ShieldCheck className="mr-2 text-primary" size={18} />
            Planejamento seguro
          </MotionDiv>

          <MotionDiv
            animate={{
              y: [0, -3, 0],
              rotate: [0, 0.5, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="absolute bottom-14 right-2 z-10 hidden rounded-full border border-border bg-white/90 px-4 py-3 text-sm font-semibold shadow-[0_18px_55px_rgba(29,29,29,0.08)] backdrop-blur md:flex"
          >
            <Sparkles className="mr-2 text-primary" size={18} />
            Estética natural
          </MotionDiv> */}
          {/* <div className="absolute inset-x-4 bottom-0 top-0 rounded-[999px] bg-[#E9DCCC]" /> */}
          <Image
            alt="Dentista realizando atendimento humanizado em paciente"
            className="relative z-1 ml-auto h-auto w-[108%] max-w-none object-cover object-center md:w-[112%] lg:w-[122%]"
            height={980}
            priority
            src="/images/hero2.png"
            width={1250}
          />
        </div>
      </div>
    </section>
  );
}
