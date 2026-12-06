import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { PageId } from '../types';
import { ASSET_PATHS } from '../data/cooperativeData';
import { ResilientImage } from './ResilientImage';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'cobertura', label: 'Cobertura' },
  { id: 'como-aderir', label: 'Como Aderir' },
  { id: 'drive', label: 'Drive' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="bg-surface/95 text-primary border-b border-outline-variant/30 backdrop-blur-md w-full top-0 sticky z-50">
      <div className="flex justify-between items-center gap-8 w-full px-5 md:px-20 max-w-[1280px] mx-auto h-20">
        {/* Zone 1: Brand mark */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNav('inicio');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-md"
        >
          <ResilientImage
            src={ASSET_PATHS.logo}
            alt="Logótipo Cooperativa Ambiental Reciclar Para Brilhar Angola"
            className="h-12 w-auto object-contain rounded-md bg-white p-0.5"
          />
          <span className="font-display text-base md:text-lg font-bold tracking-tight text-primary whitespace-nowrap shrink-0">
            Reciclar Para Brilhar
          </span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`font-display text-sm tracking-[0.03em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm ${
                  isActive
                    ? 'text-secondary font-bold border-b-2 border-secondary pb-1'
                    : 'text-on-surface-variant font-semibold hover:text-secondary pb-1 border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleNav('como-aderir')}
            className="inline-flex items-center gap-2 bg-secondary-fixed text-on-secondary-fixed font-display text-sm font-bold px-6 py-2.5 rounded-full hover:bg-secondary hover:text-on-secondary transition-colors duration-200 shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>Aderir Agora</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu principal'}
          className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-primary hover:bg-surface-container rounded-lg transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-surface/95 backdrop-blur-md border-t border-outline-variant/30 px-5 py-4 space-y-2"
        >
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`block font-display text-sm py-2.5 px-3 rounded-lg transition-colors ${
                    isActive
                      ? 'text-secondary font-bold bg-secondary-container/15'
                      : 'text-on-surface-variant font-semibold hover:text-primary hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleNav('como-aderir')}
              className="w-full inline-flex items-center justify-center gap-2 bg-secondary-fixed text-on-secondary-fixed font-display text-sm font-bold px-6 py-3 rounded-full hover:bg-secondary hover:text-on-secondary transition-colors shadow-sm cursor-pointer"
            >
              <span>Aderir Agora</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
