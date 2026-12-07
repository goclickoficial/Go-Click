import React, { useState } from 'react';
import { GOCLICK_LOGO_URL } from '../data/goclickData';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  size?: 'default' | 'navbar';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'header',
  size = 'default',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const isNavbarSize = size === 'navbar';

  return (
    <a
      href="#topo"
      aria-label="GoClick — Início"
      className={`inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] focus-visible:ring-offset-2 rounded-lg shrink-0 ${className}`}
    >
      {!imgFailed ? (
        <div
          className={
            isNavbarSize
              ? 'h-[100px] w-[100px] flex items-center overflow-hidden rounded-md bg-white'
              : 'h-9 sm:h-10 w-auto flex items-center overflow-hidden rounded-md bg-white'
          }
        >
          <img
            src={GOCLICK_LOGO_URL}
            alt="GoClick — Totens & experiências em eventos"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={
              isNavbarSize
                ? 'h-[100px] w-[100px] object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.03]'
                : 'h-9 sm:h-10 w-auto object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.03]'
            }
          />
        </div>
      ) : (
        <div className="inline-flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F0F0F] text-white transition-transform duration-200 group-hover:scale-105"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="3" />
              <path d="M12 3v6M19.8 7.5l-5.2 3M19.8 16.5l-5.2-3M12 21v-6M4.2 16.5l5.2-3M4.2 7.5l5.2 3" />
            </svg>
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-[#0F0F0F] whitespace-nowrap">
            GoClick
          </span>
        </div>
      )}

      {variant === 'footer' && (
        <span className="hidden sm:inline-block border-l border-[#E5E7EB] pl-3 text-xs font-medium text-[#6B7280] whitespace-nowrap">
          Totens &amp; experiências em eventos
        </span>
      )}
    </a>
  );
};

export const ShutterApertureMark: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3" />
    <path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94" />
  </svg>
);

export const ShutterDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-[#E5E7EB]" />
    <ShutterApertureMark className="w-4 h-4 text-[#9E9E9E]" />
    <div className="h-px flex-1 bg-[#E5E7EB]" />
  </div>
);
