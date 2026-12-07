import React from 'react';

interface WhatsAppIconProps {
  className?: string;
}

export const WhatsAppIcon: React.FC<WhatsAppIconProps> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
    stroke="currentColor"
    strokeWidth={1.9}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <path d="M9.5 9.5c.3 1.4 1.6 3 3.5 3.8.5.2 1 .2 1.4-.1l.6-.5c.3-.2.7-.2 1 0l1.1.7c.3.2.4.6.2.9-.4.8-1.2 1.3-2.1 1.3-2.6 0-5.8-2.4-6.9-5.2-.3-.8 0-1.8.8-2.2.3-.2.7-.1.9.2l.6 1.1c.1.3.1.7-.1 1l-.4.4" />
  </svg>
);
