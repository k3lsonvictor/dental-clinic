import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FadeUp, MotionDiv } from "@/components/motion";

const specialties = [
  {
    title: "Clareamento Dental",
    description: "Dentes mais brancos e um sorriso radiante.",
    image:
      "/images/specialties/clareamento.png",
  },
  {
    title: "Implantes Dentários",
    description: "Solução definitiva para recuperar função e estética.",
    image:
      "/images/specialties/implante.png",
  },
  {
    title: "Ortodontia",
    description: "Alinhamento perfeito para um sorriso saudável.",
    image:
      "/images/specialties/ortodontia.png",
  },
  {
    title: "Lentes de Contato Dental",
    description: "Transformação estética com naturalidade.",
    image:
      "/images/specialties/lentes.png",
  },
];

export function Specialties() {
  return (
    <section className="bg-white py-20 md:py-24" id="tratamentos">
      <div className="section-shell">
        <FadeUp>
          <p className="text-lg font-bold text-primary">Especialidades</p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl font-light leading-tight md:text-5xl">
            Tratamentos para realçar{" "}
            <span className="text-primary">a beleza</span> do seu sorriso.
          </h2>
        </FadeUp>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((item, index) => (
            <FadeUp delay={index * 0.07} key={item.title}>
              <MotionDiv
                className="group h-full overflow-hidden rounded-lg border border-border bg-[#F9F6F2] shadow-[0_12px_32px_rgba(29,29,29,0.05)]"
                whileHover={{ y: -8, scale: 1.015 }}
                transition={{ duration: 0.28 }}
              >
                <div className="relative aspect-[1.25] overflow-hidden">
                  <Image
                    alt={item.title}
                    className="object-cover transition duration-500 group-hover:scale-105"
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    src={item.image}
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-3xl font-light leading-none">
                      {item.title}
                    </h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-primary opacity-0 transition group-hover:opacity-100"
                      size={20}
                    />
                  </div>
                  <p className="mt-6 text-sm leading-6 text-secondary">
                    {item.description}
                  </p>
                </div>
              </MotionDiv>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
