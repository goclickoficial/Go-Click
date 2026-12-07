import React from 'react';
import { HERO_WHATSAPP_URL } from '../data/goclickData';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={HERO_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a GoClick no WhatsApp"
      title="Pedir orçamento no WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] focus-visible:ring-offset-2"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/35 motion-safe:animate-ping [animation-duration:2.8s]"
      />
      <WhatsAppIcon className="relative h-6 w-6 text-white" />
    </a>
  );
};
