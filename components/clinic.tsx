import Image from "next/image";
import { HeartHandshake, ScanLine, ShieldCheck, Sofa } from "lucide-react";
import { FadeUp, MotionDiv } from "@/components/motion";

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
    <section
      className="premium-bg relative overflow-hidden bg-[linear-gradient(135deg,#F1EDE7_0%,#FFFFFF_52%,#EFE7DD_100%)] py-20 md:py-24"
      id="clinica"
    >
      <div className="organic-lines absolute inset-x-0 top-0 h-96 opacity-30" />

      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <FadeUp delay={0.08}>
          <div className="relative min-h-[520px]">
            <div className="absolute inset-6 rounded-lg bg-white/55 shadow-[0_24px_80px_rgba(83,60,38,0.08)]" />
            <div className="relative aspect-[0.95] overflow-hidden rounded-lg shadow-[0_28px_80px_rgba(29,29,29,0.13)] lg:aspect-[1.04]">
              <Image
                alt="Recepção moderna e acolhedora da clínica odontológica"
                className="object-cover"
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 55vw, 100vw"
                src="/images/clinic/clinic.png"
              />
            </div>

            <MotionDiv
              className="absolute -right-2 top-10 hidden rounded-lg border border-white/80 bg-white/90 p-4 shadow-[0_22px_60px_rgba(29,29,29,0.1)] backdrop-blur md:block"
              initial={{ opacity: 0, x: 34 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: "-80px" }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <span className="flex items-center gap-2 text-sm font-bold text-primary">
                <ShieldCheck aria-hidden="true" size={18} />
                Biossegurança
              </span>
              <p className="mt-2 max-w-44 text-sm leading-5 text-secondary">
                Protocolos rigorosos em cada atendimento.
              </p>
            </MotionDiv>

            <MotionDiv
              className="absolute -bottom-4 left-6 hidden rounded-lg border border-white/80 bg-white/90 p-5 shadow-[0_22px_60px_rgba(29,29,29,0.1)] backdrop-blur sm:block"
              initial={{ opacity: 0, x: -34 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: "-80px" }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <p className="font-display text-3xl leading-none text-primary">15+</p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                anos de cuidado especializado
              </p>
            </MotionDiv>
          </div>
        </FadeUp>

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
                  <MotionDiv
                    className="flex max-w-xl gap-4 rounded-lg border border-white/70 bg-white/86 p-6 shadow-[0_16px_44px_rgba(29,29,29,0.05)] backdrop-blur transition-shadow hover:shadow-[0_24px_56px_rgba(78,57,36,0.1)]"
                    initial={{ opacity: 0, x: 26 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    viewport={{ once: true, margin: "-80px" }}
                    whileInView={{ opacity: 1, x: 0 }}
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#F6EFE6] text-primary">
                      <Icon aria-hidden="true" size={22} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold">{item.title}</h3>
                      <p className="mt-2 leading-7 text-secondary">
                        {item.description}
                      </p>
                    </div>
                  </MotionDiv>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
