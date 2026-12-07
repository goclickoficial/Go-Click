import React, { useState } from 'react';
import { ChevronDown, Maximize2, PlugZap } from 'lucide-react';
import { FAQ_ITEMS } from '../data/goclickData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-titulo"
      className="border-t border-[#E5E7EB] bg-[#F7F8FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading & Simple Technical Requirements Box */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#6B7280]">
              Requisitos Técnicos &amp; Dúvidas Frequentes
            </p>
            <h2
              id="duvidas-titulo"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F0F0F] sm:text-4xl text-balance"
            >
              Tudo o que você precisa saber antes do evento
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Nosso totem foi desenvolvido para instalação rápida e limpa em qualquer salão, sítio, hotel ou espaço corporativo.
            </p>

            {/* Simple Requirements Box */}
            <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h3 className="font-display text-base font-bold text-[#0F0F0F]">
                Requisitos simples do local
              </h3>
              <p className="mt-1 text-xs text-[#6B7280]">
                Tudo o que o espaço precisa disponibilizar para a montagem:
              </p>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] text-[#0F0F0F]">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-[#0F0F0F] font-mono tabular-nums">
                      1,5m × 1,5m de área livre
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#4B5563]">
                      Espaço plano e coberto para posicionar o totem com conforto para grupos.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] text-[#0F0F0F]">
                    <PlugZap className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-[#0F0F0F] font-mono tabular-nums">
                      1 tomada 127V ou 220V
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#4B5563]">
                      Ponto de energia elétrica padrão próximo ao local escolhido.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Accordion FAQ */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E5E7EB] rounded-2xl border border-[#E5E7EB] bg-white">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                return (
                  <div key={item.id} className="px-6 py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] rounded"
                    >
                      <span className="font-display text-base font-semibold text-[#0F0F0F] sm:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#6B7280] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0F0F0F]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="mt-3 pr-6 text-sm leading-relaxed text-[#4B5563]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
