import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/goclickData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      aria-labelledby="depoimentos-titulo"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#6B7280]">
              Prova Social · Depoimentos
            </p>
            <h2
              id="depoimentos-titulo"
              className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#0F0F0F] sm:text-4xl text-balance"
            >
              Quem contratou recomenda a experiência GoClick
            </h2>
          </div>
          <p className="text-sm font-medium text-[#4B5563]">
            Pontualidade, monitoria dedicada e impressão fotográfica de alto padrão
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-[#0F0F0F]"
                    aria-label="Avaliação 5 de 5 estrelas"
                  >
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-[#0F0F0F] text-[#0F0F0F]" />
                    ))}
                  </div>
                  <span className="font-mono text-xs font-medium tabular-nums text-[#6B7280]">
                    5.0
                  </span>
                </div>

                <blockquote className="mt-5 text-sm leading-relaxed text-[#374151] sm:text-[15px]">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-[#E5E7EB] pt-4">
                <p className="mt-2 font-mono text-[11px] font-medium tabular-nums text-[#0F0F0F]">
                  {item.metrics}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
