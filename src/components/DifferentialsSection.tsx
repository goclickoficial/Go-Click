import React from 'react';
import { Camera, Printer, QrCode, Users } from 'lucide-react';
import { DIFFERENTIALS } from '../data/goclickData';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  unlimited: Camera,
  'instant-print': Printer,
  'qr-digital': QrCode,
  'specialized-team': Users,
};

export const DifferentialsSection: React.FC = () => {
  return (
    <section
      aria-labelledby="diferenciais-titulo"
      className="border-y border-[#E5E7EB] bg-[#F7F8FA] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#6B7280]">
              Por que escolher a GoClick
            </p>
            <h2
              id="diferenciais-titulo"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F0F0F] sm:text-3xl text-balance"
            >
              Tecnologia fotográfica sem complicação no seu evento
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#6B7280]">
            Estrutura completa para gerar interação genuína, impressões rápidas e lembranças físicas e digitais.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIALS.map((item) => {
            const Icon = ICON_MAP[item.id] ?? Camera;
            return (
              <article
                key={item.id}
                className="shutter-card flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] text-[#0F0F0F]">
                      <Icon className="h-5 w-5 stroke-[1.6]" />
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-[#9E9E9E]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-[#0F0F0F]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#E5E7EB] pt-3 text-xs font-medium text-[#6B7280] font-mono tabular-nums">
                  {item.metric}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
