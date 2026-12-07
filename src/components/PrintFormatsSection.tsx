import React from 'react';
import { QrCode } from 'lucide-react';
import { PRINT_FORMAT_CARDS, STRIP_FOOTER_SIGNATURE } from '../data/goclickData';

const SAMPLE_PHOTOS = [
  '/src/assets/images/event_wedding_1796589533656.jpg',
  '/src/assets/images/event_birthday_1796589534992.jpg',
  '/src/assets/images/event_graduation_1796589534549.jpg',
  '/src/assets/images/event_corporate_1796589534870.jpg',
];

const FormatVisualPreview: React.FC<{ id: 'tirinhas' | 'postal' | 'mosaico' | 'polaroid' }> = ({
  id,
}) => {
  if (id === 'tirinhas') {
    return (
      <div className="relative grid grid-cols-2 gap-2 rounded-lg border border-[#E5E7EB] bg-white p-2 shadow-xs">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-1 left-1/2 -translate-x-1/2 border-l border-dashed border-[#D1D5DB]"
        />
        {[0, 1].map((strip) => (
          <div key={strip} className="space-y-1">
            {[0, 1, 2].map((pose) => (
              <div key={pose} className="aspect-[16/10] overflow-hidden rounded-[2px] bg-[#E5E7EB]">
                <img
                  src={SAMPLE_PHOTOS[pose]}
                  alt={`Exemplo de tirinha via ${strip + 1} pose ${pose + 1}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ))}
            <p className="truncate pt-0.5 text-center font-mono text-[6px] text-[#6B7280]">
              @goclickoficial
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (id === 'postal') {
    return (
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-2 shadow-xs">
        <div className="aspect-[3/2] overflow-hidden rounded-[3px] bg-[#E5E7EB]">
          <img
            src={SAMPLE_PHOTOS[0]}
            alt="Exemplo de foto única 10x15 cm estilo postal"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between border-t border-[#E5E7EB] pt-1">
          <span className="font-display text-[9px] font-bold text-[#0F0F0F]">Marina &amp; Henrique</span>
          <span className="font-mono text-[7px] text-[#6B7280]">10×15 cm</span>
        </div>
      </div>
    );
  }

  if (id === 'mosaico') {
    return (
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-2 shadow-xs">
        <div className="grid grid-cols-2 gap-1">
          {SAMPLE_PHOTOS.map((src, idx) => (
            <div key={idx} className="aspect-[4/3] overflow-hidden rounded-[2px] bg-[#E5E7EB]">
              <img
                src={src}
                alt={`Pose ${idx + 1} do mosaico 10x15 cm`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
          ))}
        </div>
        <p className="mt-1.5 truncate text-center font-mono text-[7px] text-[#6B7280]">
          {STRIP_FOOTER_SIGNATURE}
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2.5">
      <div className="w-32 rounded-md border border-[#E5E7EB] bg-white p-2 pb-3 shadow-xs">
        <div className="aspect-square overflow-hidden rounded-[2px] bg-[#E5E7EB]">
          <img
            src={SAMPLE_PHOTOS[1]}
            alt="Exemplo de moldura estilo Polaroid"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="mt-1.5 text-center font-display text-[8px] font-bold text-[#0F0F0F]">
          Dedicatória do Evento
        </p>
      </div>

      <div className="flex flex-col items-center rounded-lg border border-[#E5E7EB] bg-white p-2 text-center shadow-xs">
        <QrCode className="h-8 w-8 text-[#0F0F0F]" />
        <span className="mt-1 font-mono text-[7px] font-medium text-[#6B7280]">
          GIF &amp; Boomerang
        </span>
      </div>
    </div>
  );
};

export const PrintFormatsSection: React.FC = () => {
  return (
    <section
      id="formatos"
      aria-labelledby="formatos-titulo"
      className="border-t border-[#E5E7EB] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#C89D6C]">
              Versatilidade em Papel Fotográfico 10×15 cm
            </p>
            <h2
              id="formatos-titulo"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F0F0F] sm:text-4xl text-balance"
            >
              Escolha o formato da sua lembrança (10×15 cm)
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4B5563]">
            Você tem liberdade total para definir o layout das impressões e os formatos digitais junto com nossa equipe antes da festa.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRINT_FORMAT_CARDS.map((card) => (
            <article
              key={card.id}
              className="shutter-card flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] p-5 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="mb-4 flex items-center justify-between text-xs text-[#6B7280]">
                  <span className="font-mono font-semibold tabular-nums text-[#0F0F0F]">
                    {card.number}
                  </span>
                  <span className="text-[11px] font-medium text-[#6B7280]">{card.badge}</span>
                </div>

                {/* Miniature Visual Illustration of Layout */}
                <div className="mb-5 flex min-h-[156px] items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] p-2">
                  <div className="w-full max-w-[205px]">
                    <FormatVisualPreview id={card.id} />
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold tracking-tight text-[#0F0F0F]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {card.description}
                </p>
              </div>

              <div className="mt-5 border-t border-[#E5E7EB] pt-3">
                <a
                  href="#orcamento"
                  className="text-xs font-semibold text-[#0F0F0F] underline decoration-[#C89D6C] underline-offset-4 transition-colors hover:text-[#4B5563]"
                >
                  Personalizar este formato
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
