import React from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  HERO_WHATSAPP_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  SERVICE_REGION,
  WHATSAPP_DISPLAY,
} from '../data/goclickData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F7F8FA] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <BrandLogo variant="footer" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4B5563]">
              Mais que um totem fotográfico: uma experiência retrô que sai da tela direto para as mãos dos seus convidados.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#0F0F0F]">
              <MapPin className="h-3.5 w-3.5 text-[#C89D6C]" />
              <span>{SERVICE_REGION}</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-wide text-[#0F0F0F]">
              Navegação
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
              <li>
                <a href="#experiencia" className="transition-colors hover:text-[#0F0F0F]">
                  O Totem Retrô
                </a>
              </li>
              <li>
                <a href="#videos" className="transition-colors hover:text-[#0F0F0F]">
                  A GoClick em Ação
                </a>
              </li>
              <li>
                <a href="#simulador" className="transition-colors hover:text-[#0F0F0F]">
                  Testar Totem Online
                </a>
              </li>
              <li>
                <a href="#personalizacao" className="transition-colors hover:text-[#0F0F0F]">
                  Impressão 10×15 cm: Tirinhas, Foto Inteira, Polaroid e Colagens
                </a>
              </li>
              <li>
                <a href="#eventos" className="transition-colors hover:text-[#0F0F0F]">
                  Eventos
                </a>
              </li>
              <li>
                <a href="#duvidas" className="transition-colors hover:text-[#0F0F0F]">
                  Dúvidas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Official Contacts */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-semibold tracking-wide text-[#0F0F0F]">
              Contatos Oficiais
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-[#4B5563]">
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#0F0F0F]"
                >
                  <Instagram className="h-4 w-4 text-[#0F0F0F]" />
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
              </li>
              <li>
                <a
                  href={HERO_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-mono tabular-nums transition-colors hover:text-[#0F0F0F]"
                >
                  <Phone className="h-4 w-4 text-[#25D366]" />
                  <span>{WHATSAPP_DISPLAY}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-sm text-[#4B5563]">
                <MapPin className="h-4 w-4 text-[#C89D6C]" />
                <span>{SERVICE_REGION}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E5E7EB] pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GoClick — Totens &amp; experiências em eventos. Todos os direitos reservados.</p>
          <p>{SERVICE_REGION} · {INSTAGRAM_HANDLE}</p>
        </div>
      </div>
    </footer>
  );
};
