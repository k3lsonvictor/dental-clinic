import Image from "next/image";
import { HeartHandshake, ScanLine, Sofa } from "lucide-react";
import { FadeUp } from "@/components/motion";

const clinicFeatures = [
  {
    title: "Ambiente acolhedor",
    description: "Espaço pensado para seu bem-estar e tranquilidade.",
    icon: Sofa,
  },
  {
    title: "Tecnologia de ponta",
    description: "Mais precisão, segurança e conforto.",
    icon: ScanLine,
  },
  {
    title: "Atendimento personalizado",
    description: "Planos de tratamento individualizados.",
    icon: HeartHandshake,
  },
];

export function Clinic() {
  return (
    <section className="bg-[#ECE8E2] py-20 md:py-24" id="clinica">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-2">
        <div>
          <FadeUp>
            <p className="text-lg font-bold text-primary">Nossa Clínica</p>
            <h2 className="font-display mt-4 max-w-xl text-4xl font-light leading-tight md:text-5xl">
              Conforto, tecnologia e cuidado em cada detalhe.
            </h2>
          </FadeUp>
          <div className="mt-10 grid gap-5">
            {clinicFeatures.map((item, index) => {
              const Icon = item.icon;

              return (
                <FadeUp delay={index * 0.08} key={item.title}>
                  <article className="flex max-w-xl gap-4 rounded-lg border border-white/70 bg-white p-6 shadow-[0_16px_44px_rgba(29,29,29,0.05)]">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#F6EFE6] text-primary">
                      <Icon aria-hidden="true" size={22} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold">{item.title}</h3>
                      <p className="mt-2 leading-7 text-secondary">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </FadeUp>
              );
            })}
          </div>
        </div>

        <FadeUp delay={0.12}>
          <div className="relative aspect-[0.95] overflow-hidden rounded-lg shadow-[0_22px_70px_rgba(29,29,29,0.12)] lg:aspect-[0.86]">
            <Image
              alt="Recepção moderna e acolhedora da clínica odontológica"
              className="object-cover"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 50vw, 100vw"
              src="/images/clinic/clinic.png"
            />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
