import React, { useState } from 'react';
import { BookOpen, Copy, Sparkles } from 'lucide-react';
import { FRAME_TEMPLATES, STRIP_FOOTER_SIGNATURE } from '../data/goclickData';

type PrintFormat = 'tirinha' | 'polaroid' | 'tradicional';

const PRINT_FORMATS: { id: PrintFormat; label: string; spec: string }[] = [
  { id: 'tirinha', label: 'Tirinha (2 vias)', spec: '10 × 15 cm · 2 tirinhas de 3 poses' },
  { id: 'polaroid', label: 'Polaroid', spec: 'Moldura clássica com margem inferior' },
  { id: 'tradicional', label: '10×15 cm Tradicional', spec: 'Foto cheia 10 × 15 cm personalizada' },
];

export const PersonalizationSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(FRAME_TEMPLATES[0].id);
  const [selectedFormat, setSelectedFormat] = useState<PrintFormat>('tirinha');

  const activeTemplate =
    FRAME_TEMPLATES.find((item) => item.id === selectedId) ?? FRAME_TEMPLATES[0];

  const activeFormatSpec =
    PRINT_FORMATS.find((item) => item.id === selectedFormat)?.spec ?? PRINT_FORMATS[0].spec;

  return (
    <section
      id="personalizacao"
      aria-labelledby="personalizacao-titulo"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#6B7280]">
              Formatos e Arte Exclusiva · Tirinha, Polaroid &amp; 10×15 cm
            </p>
            <h2
              id="personalizacao-titulo"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F0F0F] sm:text-4xl text-balance"
            >
              Escolha o formato ideal e personalize cada detalhe antes do evento
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4B5563]">
            Você define o formato —{' '}
            <strong className="font-semibold text-[#0F0F0F]">
              Tirinha (duas vias em 10×15 cm), Polaroid ou foto tradicional 10×15 cm
            </strong>{' '}
            — e personaliza o layout junto com a nossa equipe.
          </p>
        </div>

        {/* Event Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Estilos de molduras por tipo de evento"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#E5E7EB] pb-4"
        >
          {FRAME_TEMPLATES.map((template) => {
            const isActive = template.id === activeTemplate.id;
            return (
              <button
                key={template.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedId(template.id)}
                className={`min-h-[42px] rounded-xl px-4 py-2 text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] ${
                  isActive
                    ? 'bg-[#0F0F0F] text-white'
                    : 'bg-[#F7F8FA] text-[#4B5563] hover:bg-[#E5E7EB]/70 hover:text-[#0F0F0F]'
                }`}
              >
                {template.category}
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Dynamic Print Format Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] p-5 sm:p-8">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-xs font-semibold tabular-nums text-[#0F0F0F]">
                  {activeFormatSpec}
                </span>

                {/* Format Switcher */}
                <div
                  role="group"
                  aria-label="Selecionar formato de impressão"
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E5E7EB] bg-white p-1"
                >
                  {PRINT_FORMATS.map((fmt) => {
                    const isFmtActive = selectedFormat === fmt.id;
                    return (
                      <button
                        key={fmt.id}
                        type="button"
                        aria-pressed={isFmtActive}
                        onClick={() => setSelectedFormat(fmt.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] ${
                          isFmtActive
                            ? 'bg-[#0F0F0F] text-white'
                            : 'text-[#4B5563] hover:text-[#0F0F0F]'
                        }`}
                      >
                        {fmt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preview 1: Tirinha (10x15 cm Dual 3-Pose Strips) */}
              {selectedFormat === 'tirinha' && (
                <div className="mx-auto max-w-lg rounded-xl border border-[#D1D5DB] bg-white p-3 sm:p-4 shadow-sm">
                  <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-dashed border-[#D1D5DB]"
                    />

                    {[
                      { label: 'Via 1 · Convidado' },
                      { label: 'Via 2 · Anfitriões' },
                    ].map((copy) => (
                      <div key={copy.label} className="flex flex-col">
                        <span className="mb-1.5 text-center text-[10px] font-medium text-[#6B7280]">
                          {copy.label}
                        </span>
                        <div
                          style={{
                            backgroundColor: activeTemplate.themeBg,
                            color: activeTemplate.themeText,
                            borderColor: activeTemplate.borderColor,
                          }}
                          className="rounded-lg border p-2.5 sm:p-3 transition-colors duration-200"
                        >
                          <div className="mb-2.5 border-b border-current/15 pb-2 text-center">
                            <p className="truncate font-display text-xs sm:text-sm font-bold tracking-tight">
                              {activeTemplate.eventTitle}
                            </p>
                            <p
                              style={{ color: activeTemplate.themeAccent }}
                              className="font-mono text-[9px] tabular-nums"
                            >
                              {activeTemplate.eventSubtitle}
                            </p>
                          </div>

                          <div className="space-y-2">
                            {[0, 1, 2].map((pose) => (
                              <div
                                key={pose}
                                className="aspect-[4/3] overflow-hidden rounded-[3px] bg-[#E5E7EB]"
                              >
                                <img
                                  src={activeTemplate.photoImage}
                                  alt={`${activeTemplate.eventTitle} — pose ${pose + 1}`}
                                  referrerPolicy="no-referrer"
                                  className={`h-full w-full object-cover ${
                                    pose === 1 ? 'scale-105' : pose === 2 ? 'object-top' : ''
                                  }`}
                                />
                              </div>
                            ))}
                          </div>

                          <p
                            style={{ color: activeTemplate.themeAccent }}
                            className="mt-2.5 truncate text-center font-mono text-[8px] sm:text-[9px]"
                          >
                            {STRIP_FOOTER_SIGNATURE}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Preview 2: Polaroid */}
              {selectedFormat === 'polaroid' && (
                <div className="mx-auto max-w-[300px]">
                  <div
                    style={{
                      backgroundColor: activeTemplate.themeBg,
                      color: activeTemplate.themeText,
                      borderColor: activeTemplate.borderColor,
                    }}
                    className="rounded-lg border p-4 pb-6 shadow-sm transition-colors duration-200"
                  >
                    <div className="aspect-square overflow-hidden rounded-[4px] bg-[#E5E7EB]">
                      <img
                        src={activeTemplate.photoImage}
                        alt={`${activeTemplate.eventTitle} — formato Polaroid`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="mt-5 text-center">
                      <p className="font-display text-lg font-bold tracking-tight">
                        {activeTemplate.eventTitle}
                      </p>
                      <p
                        style={{ color: activeTemplate.themeAccent }}
                        className="mt-0.5 font-mono text-xs tabular-nums"
                      >
                        {activeTemplate.eventSubtitle}
                      </p>
                      <p
                        style={{ color: activeTemplate.themeAccent }}
                        className="mt-3 font-mono text-[9px]"
                      >
                        {STRIP_FOOTER_SIGNATURE}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Preview 3: Foto Tradicional 10x15 cm */}
              {selectedFormat === 'tradicional' && (
                <div className="mx-auto max-w-md">
                  <div
                    style={{
                      backgroundColor: activeTemplate.themeBg,
                      color: activeTemplate.themeText,
                      borderColor: activeTemplate.borderColor,
                    }}
                    className="rounded-xl border p-4 shadow-sm transition-colors duration-200"
                  >
                    <div className="aspect-[3/2] overflow-hidden rounded-lg bg-[#E5E7EB]">
                      <img
                        src={activeTemplate.photoImage}
                        alt={`${activeTemplate.eventTitle} — formato tradicional 10x15 cm`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="mt-3.5 flex items-end justify-between gap-3 border-t border-current/15 pt-3">
                      <div className="min-w-0">
                        <p className="truncate font-display text-base font-bold tracking-tight">
                          {activeTemplate.eventTitle}
                        </p>
                        <p
                          style={{ color: activeTemplate.themeAccent }}
                          className="truncate font-mono text-[11px] tabular-nums"
                        >
                          {activeTemplate.eventSubtitle}
                        </p>
                      </div>
                      <p
                        style={{ color: activeTemplate.themeAccent }}
                        className="shrink-0 font-mono text-[9px]"
                      >
                        {STRIP_FOOTER_SIGNATURE}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Editorial Details & Customization Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs font-medium text-[#C89D6C]">
                Estilo selecionado · {activeTemplate.shortLabel}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F0F0F]">
                {activeTemplate.category}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                {activeTemplate.caption}
              </p>
            </div>

            <div className="space-y-4 border-t border-[#E5E7EB] pt-6">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] text-[#0F0F0F]">
                  <Copy className="h-4 w-4 text-[#C89D6C]" />
                </span>
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#0F0F0F]">
                    Tirinha, Polaroid ou 10×15 cm tradicional
                  </h4>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    {selectedFormat === 'tirinha'
                      ? activeTemplate.guestbookNote
                      : selectedFormat === 'polaroid'
                      ? 'Estilo nostálgico com moldura branca ampla para monograma, data do evento ou recado dos convidados.'
                      : 'Foto cheia 10×15 cm com borda personalizada ideal para retratos em grupo e ativações de marca.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] text-[#0F0F0F]">
                  <BookOpen className="h-4 w-4 text-[#C89D6C]" />
                </span>
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#0F0F0F]">
                    Papel fotográfico que não desbota
                  </h4>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    Impressão térmica profissional saída direto da estação em madeira combinando com o totem.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] text-[#0F0F0F]">
                  <Sparkles className="h-4 w-4 text-[#C89D6C]" />
                </span>
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#0F0F0F]">
                    Layout criado com você antes da festa
                  </h4>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    Você aprova cores, fontes, monograma ou logotipo junto com nossa equipe antes do evento.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#orcamento"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#0F0F0F] px-5 py-2.5 text-sm font-semibold text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-white whitespace-nowrap shrink-0"
              >
                Personalizar meu layout agora
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
