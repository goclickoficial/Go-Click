import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, ShieldCheck, Sparkles, User } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/goclickData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface QuoteSectionProps {
  preselectedEventType: string;
}

const EVENT_TYPES = [
  'Casamento',
  '15 Anos / Aniversário',
  'Formatura',
  'Corporativo',
  'Outro',
];

const DURATIONS = ['3h', '4h', '5h+'] as const;

interface FormErrors {
  name?: string;
  eventType?: string;
  eventDate?: string;
  city?: string;
}

function formatIsoDateToBr(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export const QuoteSection: React.FC<QuoteSectionProps> = ({ preselectedEventType }) => {
  const [name, setName] = useState('');
  const [eventType, setEventType] = useState(preselectedEventType || 'Casamento');
  const [eventDate, setEventDate] = useState('');
  const [city, setCity] = useState('');
  const [duration, setDuration] = useState<(typeof DURATIONS)[number]>('4h');
  const [errors, setErrors] = useState<FormErrors>({});
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [formattedPreview, setFormattedPreview] = useState<string>('');

  useEffect(() => {
    if (preselectedEventType) {
      setEventType(preselectedEventType);
    }
  }, [preselectedEventType]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome para personalizar o atendimento.';
    }
    if (!eventType) {
      nextErrors.eventType = 'Selecione o tipo de evento.';
    }
    if (!eventDate) {
      nextErrors.eventDate = 'Informe a data prevista do evento.';
    }
    if (city.trim().length < 2) {
      nextErrors.city = 'Informe a cidade ou local do evento.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const brDate = formatIsoDateToBr(eventDate);
    const message = [
      'Olá, equipe GoClick! Gostaria de receber um orçamento para o Totem Fotográfico Retrô.',
      '',
      `• Nome: ${name.trim()}`,
      `• Tipo de Evento: ${eventType}`,
      `• Data do Evento: ${brDate}`,
      `• Cidade / Local: ${city.trim()}`,
      `• Duração desejada: ${duration}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(message);
    setFormattedPreview(message);
    setGeneratedUrl(waUrl);

    // Open WhatsApp via anchor click (iframe-safe, avoids window.open)
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="orcamento"
      aria-labelledby="orcamento-titulo"
      className="bg-[#0F0F0F] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column: High-Contrast Conversion Value Prop */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#9E9E9E]">
              Simulador Rápido de Orçamento
            </p>
            <h2
              id="orcamento-titulo"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance"
            >
              Garanta a sua data e receba a cotação em minutos
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D1D5DB]">
              Preencha os detalhes do seu evento ao lado. Nossa equipe já recebe as informações completas para confirmar disponibilidade de agenda e enviar os valores de acordo com a duração desejada.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/15 pt-6 text-sm text-[#D1D5DB]">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                <span>Fotos ilimitadas impressas em 10×15 cm (tirinhas, foto inteira, polaroid ou colagens)</span>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#C89D6C]" />
                <span>Totem Retrô em madeira freijó + estação de impressão + LED lateral</span>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9E9E9E]" />
                <span>Atendimento em Teixeira de Freitas - BA e região com monitoria</span>
              </div>
            </div>
          </div>

          {/* Right Column: Smart Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/15 bg-[#171717] p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Nome */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="quote-name"
                      className="mb-1.5 flex items-center gap-2 text-xs font-medium text-[#E5E7EB]"
                    >
                      <User className="h-3.5 w-3.5 text-[#9E9E9E]" />
                      <span>Seu Nome</span>
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Ex.: Mariana Almeida"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full min-h-[46px] rounded-xl border border-white/15 bg-[#0F0F0F] px-4 py-3 text-sm text-white placeholder-[#6B7280] transition-colors focus:border-white focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Tipo de Evento */}
                  <div>
                    <label
                      htmlFor="quote-type"
                      className="mb-1.5 flex items-center gap-2 text-xs font-medium text-[#E5E7EB]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#9E9E9E]" />
                      <span>Tipo de Evento</span>
                    </label>
                    <select
                      id="quote-type"
                      value={eventType}
                      onChange={(e) => {
                        setEventType(e.target.value);
                        if (errors.eventType) setErrors((prev) => ({ ...prev, eventType: undefined }));
                      }}
                      aria-invalid={Boolean(errors.eventType)}
                      className="w-full min-h-[46px] rounded-xl border border-white/15 bg-[#0F0F0F] px-4 py-3 text-sm text-white transition-colors focus:border-white focus:outline-none"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#0F0F0F] text-white">
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.eventType && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.eventType}
                      </p>
                    )}
                  </div>

                  {/* Data do Evento */}
                  <div>
                    <label
                      htmlFor="quote-date"
                      className="mb-1.5 flex items-center gap-2 text-xs font-medium text-[#E5E7EB]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#9E9E9E]" />
                      <span>Data do Evento</span>
                    </label>
                    <input
                      id="quote-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => {
                        setEventDate(e.target.value);
                        if (errors.eventDate) setErrors((prev) => ({ ...prev, eventDate: undefined }));
                      }}
                      aria-invalid={Boolean(errors.eventDate)}
                      className="w-full min-h-[46px] rounded-xl border border-white/15 bg-[#0F0F0F] px-4 py-3 text-sm text-white font-mono tabular-nums transition-colors focus:border-white focus:outline-none [color-scheme:dark]"
                    />
                    {errors.eventDate && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.eventDate}
                      </p>
                    )}
                  </div>

                  {/* Cidade / Local */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="quote-city"
                      className="mb-1.5 flex items-center gap-2 text-xs font-medium text-[#E5E7EB]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#9E9E9E]" />
                      <span>Cidade / Local do Evento</span>
                    </label>
                    <input
                      id="quote-city"
                      type="text"
                      value={city}
                      onChange={(e) => {
                        setCity(e.target.value);
                        if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
                      }}
                      placeholder="Ex.: Teixeira de Freitas - BA · Espaço Villa"
                      aria-invalid={Boolean(errors.city)}
                      className="w-full min-h-[46px] rounded-xl border border-white/15 bg-[#0F0F0F] px-4 py-3 text-sm text-white placeholder-[#6B7280] transition-colors focus:border-white focus:outline-none"
                    />
                    {errors.city && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  {/* Duração desejada */}
                  <div className="sm:col-span-2">
                    <span className="mb-2 flex items-center gap-2 text-xs font-medium text-[#E5E7EB]">
                      <Clock className="h-3.5 w-3.5 text-[#9E9E9E]" />
                      <span>Duração desejada</span>
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {DURATIONS.map((option) => {
                        const isSelected = duration === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setDuration(option)}
                            aria-pressed={isSelected}
                            className={`min-h-[44px] rounded-xl border font-mono text-sm font-semibold tabular-nums transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                              isSelected
                                ? 'border-white bg-white text-[#0F0F0F]'
                                : 'border-white/15 bg-[#0F0F0F] text-[#D1D5DB] hover:border-white/40 hover:text-white'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#0F0F0F] transition-all duration-150 hover:bg-[#E5E7EB] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717]"
                >
                  <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                  <span>Enviar e Receber Cotação no WhatsApp</span>
                </button>
              </form>

              {/* Confirmation & Direct Link Feedback */}
              {generatedUrl && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-[#25D366]/40 bg-[#0F0F0F] p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        Cotação pronta para envio no WhatsApp
                      </p>
                      <p className="mt-1 text-xs text-[#9E9E9E]">
                        Caso a janela do WhatsApp não tenha aberto automaticamente, clique no botão abaixo:
                      </p>
                    </div>
                  </div>

                  <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-white/10 bg-[#171717] p-3 font-sans text-xs leading-relaxed text-[#E5E7EB]">
                    {formattedPreview}
                  </pre>

                  <a
                    href={generatedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-xs font-bold text-[#0F0F0F] transition-opacity hover:opacity-90"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#0F0F0F]" />
                    <span>Abrir conversa no WhatsApp agora</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
