import React, { useState } from 'react';
import { Camera, QrCode, Smartphone } from 'lucide-react';
import {
  HERO_TOTEM_IMAGE,
  HERO_WHATSAPP_URL,
  SERVICE_REGION,
  STRIP_FOOTER_SIGNATURE,
} from '../data/goclickData';
import { ShutterApertureMark } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

const STRIP_PHOTOS = [
  '/src/assets/images/event_wedding_1796589533656.jpg',
  '/src/assets/images/event_birthday_1796589534992.jpg',
  '/src/assets/images/event_graduation_1796589534549.jpg',
];

export const HeroSection: React.FC = () => {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-white pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline & Conversion Actions */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="mb-5 inline-flex items-center gap-2.5 text-sm font-medium text-[#4B5563]">
              <ShutterApertureMark className="h-4 w-4 text-[#C89D6C]" />
              <span>Totem Retrô · {SERVICE_REGION}</span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.1vw,3.55rem)] font-bold leading-[1.08] tracking-tight text-[#0F0F0F] text-balance">
              Transforme cada clique do seu evento em uma lembrança eterna.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
              Aluguel de Totem Fotográfico Retrô em madeira natural freijó com fotos ilimitadas, impressão instantânea em papel 10x15 cm (tirinhas duplas, foto inteira, polaroid ou colagens personalizadas) e compartilhamento na hora via QR Code.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <a
                href={HERO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0F0F0F] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#242424] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>Pedir Orçamento no WhatsApp</span>
              </a>

              <a
                href="#simulador"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#C89D6C] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F0F0F] transition-all duration-150 hover:bg-[#C89D6C]/10 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] focus-visible:ring-offset-2"
              >
                <Camera className="h-4 w-4 text-[#C89D6C]" />
                <span>Testar o Totem Online</span>
              </a>
            </div>

            {/* Micro-social proof with clean typographic separators */}
            <p className="mt-7 text-xs sm:text-sm font-medium text-[#6B7280] leading-relaxed">
              Estação de impressão em madeira
              <span className="mx-2 text-[#C89D6C]" aria-hidden="true">·</span>
              Monitoria completa
            </p>
          </div>

          {/* Right Column: Real Wooden Totem + 10x15 Dual 3-Pose Strips Mockup + QR Code */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Main Wooden Retro Totem Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-[#C89D6C]/45 bg-[#F7F8FA] aspect-[4/3]">
                {!heroImgError ? (
                  <img
                    src={HERO_TOTEM_IMAGE}
                    alt="Totem Fotográfico Retrô em madeira freijó GoClick sobre tripé preto com estação de impressão combinando"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#F7F8FA] p-8 text-center">
                    <ShutterApertureMark className="h-10 w-10 text-[#C89D6C]" />
                    <p className="mt-3 font-display text-lg font-semibold text-[#0F0F0F]">
                      Totem Retrô em Madeira GoClick
                    </p>
                    <p className="mt-1 text-sm text-[#6B7280]">
                      Madeira natural freijó, tripé preto, LED lateral e estação de impressão
                    </p>
                  </div>
                )}

                {/* Subtle viewfinder corner guides */}
                <div className="pointer-events-none absolute inset-4" aria-hidden="true">
                  <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-white/80" />
                  <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-white/80" />
                  <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-white/80" />
                  <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-white/80" />
                </div>
              </div>

              {/* Overlapping Real 10x15 Sheet (2 identical 3-pose strips) + QR Card */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12 lg:-mt-12 lg:px-3 relative z-10">
                {/* Mockup 1: DNP DS-RX1HS Print Formats Showcase */}
                <div className="shutter-card sm:col-span-7 rounded-xl border border-[#E5E7EB] bg-white p-3.5 shadow-sm">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#6B7280] mb-2.5">
                    <span className="font-mono tabular-nums font-semibold text-[#0F0F0F]">
                      Impressão · 10×15 cm
                    </span>
                    <span className="text-[#9E9E9E] truncate">Artes 100% personalizadas</span>
                  </div>

                  {/* All DNP DS-RX1HS print layouts side by side */}
                  <div className="grid grid-cols-3 gap-2 rounded-lg border border-dashed border-[#D1D5DB] bg-[#F7F8FA] p-2">
                    {/* Model 1: Tirinhas (2 Vias) */}
                    <div className="flex flex-col justify-between rounded border border-[#E5E7EB] bg-white p-1.5 text-center">
                      <div>
                        <p className="mb-1 font-display text-[8px] font-bold tracking-tight text-[#0F0F0F] truncate">
                          Tirinhas (2 Vias)
                        </p>
                        <div className="grid grid-cols-2 gap-0.5">
                          {[0, 1].map((col) => (
                            <div key={col} className="space-y-0.5 rounded-[2px] border border-[#E5E7EB] p-0.5">
                              {STRIP_PHOTOS.map((src, idx) => (
                                <div
                                  key={idx}
                                  className="aspect-[4/3] overflow-hidden rounded-[1px] bg-[#E5E7EB]"
                                >
                                  <img
                                    src={src}
                                    alt={`Tirinha via ${col + 1} pose ${idx + 1}`}
                                    referrerPolicy="no-referrer"
                                    className="h-full w-full object-cover object-top"
                                  />
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Model 2: Polaroid */}
                    <div className="flex flex-col justify-between rounded border border-[#E5E7EB] bg-white p-1.5 text-center">
                      <div>
                        <p className="mb-1 font-display text-[8px] font-bold tracking-tight text-[#0F0F0F] truncate">
                          Polaroid
                        </p>
                        <div className="rounded-[2px] border border-[#E5E7EB] bg-white p-1 pb-2.5">
                          <div className="aspect-square overflow-hidden rounded-[1px] bg-[#E5E7EB]">
                            <img
                              src={STRIP_PHOTOS[1]}
                              alt="Impressão formato Polaroid personalizada"
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Model 3: Tamanho Normal 10x15 cm */}
                    <div className="flex flex-col justify-between rounded border border-[#E5E7EB] bg-white p-1.5 text-center">
                      <div>
                        <p className="mb-1 font-display text-[8px] font-bold tracking-tight text-[#0F0F0F] truncate">
                          Normal 10×15
                        </p>
                        <div className="rounded-[2px] border border-[#E5E7EB] bg-[#0F0F0F] p-1 text-white">
                          <div className="aspect-[3/4] overflow-hidden rounded-[1px] bg-[#262626]">
                            <img
                              src={STRIP_PHOTOS[2]}
                              alt="Impressão tamanho normal 10x15 cm com moldura personalizada"
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="mt-2 truncate text-center font-mono text-[9.5px] text-[#6B7280]">
                    {STRIP_FOOTER_SIGNATURE}
                  </p>
                </div>

                {/* Mockup 2: QR Code Digital Download */}
                <div className="shutter-card sm:col-span-5 flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-3.5 shadow-sm">
                  <div className="flex items-center justify-between text-[11px] text-[#6B7280]">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0F0F0F]">
                      <Smartphone className="h-3.5 w-3.5 text-[#C89D6C]" />
                      <span>QR Code</span>
                    </span>
                    <span className="font-mono tabular-nums">Full HD</span>
                  </div>

                  <div className="my-2.5 flex items-center gap-3 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] p-2.5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-white p-1.5 text-[#0F0F0F]">
                      <QrCode className="h-full w-full stroke-[1.5]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-xs font-semibold text-[#0F0F0F]">
                        Na hora no celular
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#6B7280]">
                        Leia na tela do totem e poste na hora.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-2 text-[10px] text-[#6B7280]">
                    <span>Via 1: Convidado</span>
                    <span>Via 2: Anfitriões</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
