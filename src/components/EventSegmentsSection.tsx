import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EVENT_SEGMENTS } from '../data/goclickData';
import { ShutterApertureMark } from './BrandLogo';

interface EventSegmentsSectionProps {
  onSelectEventType?: (eventType: string) => void;
}

const SEGMENT_TO_FORM_TYPE: Record<string, string> = {
  'seg-casamentos': 'Casamento',
  'seg-aniversarios': '15 Anos / Aniversário',
  'seg-formaturas': 'Formatura',
  'seg-corporativo': 'Corporativo',
};

export const EventSegmentsSection: React.FC<EventSegmentsSectionProps> = ({
  onSelectEventType,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleChooseSegment = (segmentId: string) => {
    const mappedType = SEGMENT_TO_FORM_TYPE[segmentId];
    if (mappedType && onSelectEventType) {
      onSelectEventType(mappedType);
    }
    const target = document.getElementById('orcamento');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="eventos"
      aria-labelledby="eventos-titulo"
      className="border-y border-[#E5E7EB] bg-[#F7F8FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#6B7280]">
              Para qual evento você precisa?
            </p>
            <h2
              id="eventos-titulo"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F0F0F] sm:text-4xl text-balance"
            >
              Experiência sob medida para celebrações sociais e marcas
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#4B5563]">
            Selecione o formato do seu evento para simular o orçamento ideal em menos de um minuto.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EVENT_SEGMENTS.map((segment) => {
            const hasFailed = failedImages[segment.id];
            return (
              <article
                key={segment.id}
                className="shutter-card group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E5E7EB]">
                  {!hasFailed ? (
                    <img
                      src={segment.image}
                      alt={segment.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [segment.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F7F8FA] p-4 text-center">
                      <ShutterApertureMark className="h-8 w-8 text-[#0F0F0F]" />
                      <span className="mt-2 font-display text-sm font-semibold text-[#0F0F0F]">
                        {segment.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-[#6B7280]">
                      {segment.highlight}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#0F0F0F]">
                      {segment.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {segment.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#E5E7EB] pt-3.5">
                    <button
                      type="button"
                      onClick={() => handleChooseSegment(segment.id)}
                      className="inline-flex w-full items-center justify-between text-left text-sm font-semibold text-[#0F0F0F] transition-colors hover:text-[#4B5563] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] rounded"
                    >
                      <span>Cotar para {segment.title}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
