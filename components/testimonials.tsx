"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback } from "react";
import { FadeUp, MotionDiv } from "@/components/motion";

const testimonials = [
  {
    name: "Juliana Ferreira",
    text: "Minha experiência foi incrível. Atendimento impecável e resultado excelente.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
  },
  {
    name: "Carlos Almeida",
    text: "Profissionais excelentes e muito cuidadosos. Finalmente encontrei uma clínica em que confio.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
  },
  {
    name: "Mariana Souza",
    text: "Atendimento humanizado do início ao fim. Recomendo de olhos fechados.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
  },
  {
    name: "Renata Martins",
    text: "A clínica é linda, pontual e explica cada etapa com muita clareza.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80",
  },
];

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="premium-bg relative overflow-hidden bg-white py-20 md:py-24" id="depoimentos">
      <div className="section-shell">
        <div className="flex items-end justify-between gap-6">
          <FadeUp>
            <p className="text-lg font-bold text-primary">Depoimentos</p>
            <h2 className="font-display mt-4 text-4xl font-light leading-tight md:text-5xl">
              O que nossos clientes dizem.
            </h2>
          </FadeUp>
          <div className="hidden gap-3 sm:flex">
            <button
              aria-label="Depoimento anterior"
              className="grid size-11 place-items-center rounded-full border border-primary/35 text-primary transition hover:bg-primary hover:text-white"
              onClick={scrollPrev}
              type="button"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              aria-label="Próximo depoimento"
              className="grid size-11 place-items-center rounded-full border border-primary/35 text-primary transition hover:bg-primary hover:text-white"
              onClick={scrollNext}
              type="button"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <FadeUp className="mt-12">
          <div className="overflow-hidden pt-7" ref={emblaRef}>
            <div className="-ml-5 flex">
              {testimonials.map((item, index) => (
                <article
                  className="min-w-0 flex-[0_0_100%] pl-5 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                  key={item.name}
                >
                  <MotionDiv
                    className="relative flex h-full min-h-[260px] flex-col rounded-lg border border-border bg-[#F9F6F2] px-8 pb-8 pt-14 shadow-[0_14px_38px_rgba(29,29,29,0.05)]"
                    initial={{ opacity: 0, y: 24 }}
                    transition={{
                      duration: 0.62,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    viewport={{ once: true, margin: "-80px" }}
                    whileInView={{ opacity: 1, y: 0 }}
                  >
                    <Image
                      alt={`Foto de ${item.name}`}
                      className="absolute -top-7 left-8 size-16 rounded-full border-4 border-white object-cover"
                      height={64}
                      loading="lazy"
                      src={item.image}
                      width={64}
                    />
                    <p className="min-h-24 font-display text-xl leading-7 text-[#383838]">
                      {item.text}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-4 pt-7">
                      <strong>{item.name}</strong>
                      <span
                        aria-label="Avaliação 5 de 5 estrelas"
                        className="flex text-primary"
                      >
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star
                            aria-hidden="true"
                            fill="currentColor"
                            key={index}
                            size={16}
                          />
                        ))}
                      </span>
                    </div>
                  </MotionDiv>
                </article>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
