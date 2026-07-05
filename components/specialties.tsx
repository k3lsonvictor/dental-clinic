import Image from "next/image";
import {
  ArrowUpRight,
  BadgeCheck,
  Braces,
  Gem,
  Sparkles,
} from "lucide-react";
import { FadeUp, MotionDiv } from "@/components/motion";

const specialties = [
  {
    title: "Clareamento Dental",
    description: "Dentes mais brancos e um sorriso radiante.",
    image:
      "/images/specialties/clareamento.png",
    icon: Sparkles,
  },
  {
    title: "Implantes Dentários",
    description: "Solução definitiva para recuperar função e estética.",
    image:
      "/images/specialties/implante.png",
    icon: BadgeCheck,
  },
  {
    title: "Ortodontia",
    description: "Alinhamento perfeito para um sorriso saudável.",
    image:
      "/images/specialties/ortodontia.png",
    icon: Braces,
  },
  {
    title: "Lentes de Contato Dental",
    description: "Transformação estética com naturalidade.",
    image:
      "/images/specialties/lentes.png",
    icon: Gem,
  },
];

export function Specialties() {
  return (
    <section className="premium-bg relative overflow-hidden bg-white py-20 md:py-24" id="tratamentos">
      <div className="organic-lines absolute inset-x-0 bottom-0 h-80 opacity-25" />
      <div className="section-shell">
        <FadeUp>
          <p className="text-lg font-bold text-primary">Especialidades</p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl font-light leading-tight md:text-5xl">
            Tratamentos para realçar{" "}
            <span className="text-primary">a beleza</span> do seu sorriso.
          </h2>
        </FadeUp>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeUp delay={index * 0.07} key={item.title}>
                <MotionDiv
                  className="group relative h-full overflow-hidden rounded-lg border border-border bg-[#F9F6F2] shadow-[0_12px_32px_rgba(29,29,29,0.05)] transition-shadow duration-500 hover:shadow-[0_24px_58px_rgba(78,57,36,0.12)]"
                  whileHover={{ y: -9, scale: 1.012 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="relative aspect-[1.25] overflow-hidden">
                    <Image
                      alt={item.title}
                      className="object-cover transition duration-700 ease-out group-hover:scale-[1.08]"
                      fill
                      loading={index === 0 ? "eager" : "lazy"}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      src={item.image}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(29,29,29,0)_45%,rgba(29,29,29,0.18)_100%)] opacity-0 transition duration-500 group-hover:opacity-100" />
                  </div>
                  <span className="absolute left-6 top-[calc(56%-24px)] grid size-12 place-items-center rounded-full border border-white/80 bg-white text-primary shadow-[0_14px_32px_rgba(29,29,29,0.1)] transition duration-500 group-hover:-translate-y-1">
                    <Icon aria-hidden="true" size={21} strokeWidth={1.7} />
                  </span>
                  <div className="p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-3xl font-light leading-none">
                        {item.title}
                      </h3>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-1 shrink-0 translate-x-2 -translate-y-2 text-primary opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                        size={20}
                      />
                    </div>
                    <p className="mt-6 text-sm leading-6 text-secondary">
                      {item.description}
                    </p>
                  </div>
                </MotionDiv>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
