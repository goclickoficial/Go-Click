import React, { useState } from 'react';
import { Aperture, ArrowRight, Camera, Monitor, Printer, QrCode, Sun } from 'lucide-react';
import { EQUIPMENT_SPECS, EXPERIENCE_TOTEM_IMAGE } from '../data/goclickData';
import { ShutterApertureMark } from './BrandLogo';

const SPEC_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'wood-totem': Aperture,
  'unlimited-photos': Camera,
  'custom-10x15': Printer,
  'digital-gifs': QrCode,
};

export const ExperienceSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-titulo"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Real Wooden Totem + Matching Printer Box Showcase */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#C89D6C]/45 bg-[#F7F8FA] min-h-[340px]">
              {!imgError ? (
                <img
                  src={EXPERIENCE_TOTEM_IMAGE}
                  alt="Totem Fotográfico Retrô em Madeira Freijó GoClick sobre tripé preto e estação de impressão cúbica em madeira"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center p-8 text-center">
                  <ShutterApertureMark className="h-12 w-12 text-[#C89D6C]" />
                  <p className="mt-4 font-display text-lg font-semibold text-[#0F0F0F]">
                    Totem Retrô em Madeira Natural
                  </p>
                  <p className="mt-1 text-sm text-[#6B7280]">
                    Gabinete em freijó com frestas venezianas, tripé preto e caixa impressora
                  </p>
                </div>
              )}

              {/* Hardware Spec Strip */}
              <div className="border-t border-[#E5E7EB] bg-white/95 backdrop-blur-sm px-4 py-3.5 sm:absolute sm:inset-x-4 sm:bottom-4 sm:rounded-xl sm:border">
                <div className="grid grid-cols-2 gap-2.5 text-xs font-medium text-[#374151] sm:flex sm:flex-wrap sm:items-center sm:justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[#0F0F0F]">
                    <Aperture className="h-3.5 w-3.5 text-[#C89D6C]" />
                    Câmera de Alta Qualidade Profissional + Refletor Pixar
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sun className="h-3.5 w-3.5 text-[#C89D6C]" />
                    Painel LED Lateral
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Monitor className="h-3.5 w-3.5 text-[#C89D6C]" />
                    Tela Vertical Touch
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Printer className="h-3.5 w-3.5 text-[#C89D6C]" />
                    Caixa Impressora Madeira
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy & 4 Service Specification Cards */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-[#9E9E9E]">
              Nosso Equipamento · Madeira Natural Freijó
            </p>
            <h2
              id="experiencia-titulo"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F0F0F] sm:text-4xl text-balance"
            >
              Totem Retrô em Madeira: charme artesanal e iluminação de estúdio
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              Construído em madeira clara natural estilo freijó com frestas venezianas e estação de impressão combinando, o equipamento entrega impressões 10×15 cm no formato que você preferir.
            </p>

            {/* 4 Highlight Cards beside the Totem Image */}
            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {EQUIPMENT_SPECS.map((spec) => {
                const Icon = SPEC_ICONS[spec.id] ?? Aperture;
                return (
                  <article
                    key={spec.id}
                    className="shutter-card rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] p-4 transition-colors duration-150 hover:border-[#C89D6C]/60"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#0F0F0F]">
                        <Icon className="h-4 w-4 text-[#C89D6C]" />
                      </span>
                      <h3 className="font-display text-sm font-bold leading-snug text-[#0F0F0F]">
                        {spec.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
                      {spec.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#simulador"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F0F0F] px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#262626] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] focus-visible:ring-offset-2"
              >
                <span>Testar o Totem Agora</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#formatos"
                className="text-sm font-medium text-[#4B5563] underline decoration-[#C89D6C] underline-offset-4 transition-colors hover:text-[#0F0F0F]"
              >
                Ver formatos 10×15 cm disponíveis
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
