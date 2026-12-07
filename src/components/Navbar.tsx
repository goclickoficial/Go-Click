import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { href: '#experiencia', label: 'O Totem' },
  { href: '#videos', label: 'Vídeos' },
  { href: '#simulador', label: 'Testar Totem' },
  { href: '#personalizacao', label: 'Formatos de impressão' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-[#E5E7EB]'
          : 'bg-white/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex min-h-16 py-1 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <BrandLogo variant="header" size="navbar" />

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#4B5563] transition-colors duration-150 hover:text-[#0F0F0F] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#0F0F0F] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#orcamento"
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#0F0F0F] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#262626] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] focus-visible:ring-offset-2"
          >
            Solicitar Orçamento
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#0F0F0F] transition-colors hover:bg-[#F7F8FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#E5E7EB] bg-white/95 backdrop-blur-md">
          <nav
            aria-label="Navegação mobile"
            className="mx-auto flex max-w-6xl flex-col px-4 py-4 space-y-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#0F0F0F] transition-colors hover:bg-[#F7F8FA]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-[#E5E7EB]">
              <a
                href="#orcamento"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#0F0F0F] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#262626]"
              >
                Solicitar Orçamento
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
