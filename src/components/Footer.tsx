import { LegalModalType, PageId } from '../types';
import { ASSET_PATHS } from '../data/cooperativeData';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenLegalModal: (type: LegalModalType) => void;
}

export function Footer({ onNavigate, onOpenLegalModal }: FooterProps) {
  return (
    <footer className="bg-tertiary-container text-tertiary-fixed w-full mt-auto relative z-10 border-t border-primary-container/30">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-5 md:px-20 py-12 max-w-[1280px] mx-auto gap-6">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('inicio');
          }}
          className="font-display text-xl md:text-2xl font-semibold text-secondary-fixed flex items-center gap-3 whitespace-nowrap shrink-0"
        >
          <div className="bg-white p-1.5 rounded-lg">
            <ResilientImage
              src={ASSET_PATHS.logo}
              alt="Logótipo Cooperativa Ambiental Reciclar Para Brilhar Angola"
              className="h-11 w-auto object-contain"
            />
          </div>
          <span>Reciclar Para Brilhar</span>
        </a>

        <ul className="flex flex-wrap gap-6 items-center justify-center">
          <li>
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacidade')}
              className="font-display text-sm font-semibold text-tertiary-fixed/85 hover:text-secondary-fixed transition-colors cursor-pointer whitespace-nowrap"
            >
              Privacidade
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onOpenLegalModal('termos')}
              className="font-display text-sm font-semibold text-tertiary-fixed/85 hover:text-secondary-fixed transition-colors cursor-pointer whitespace-nowrap"
            >
              Termos de Serviço
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onOpenLegalModal('contactos')}
              className="font-display text-sm font-bold text-secondary-fixed hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Contactos
            </button>
          </li>
        </ul>

        <div className="text-sm text-tertiary-fixed/75 text-center md:text-right">
          © 2026 Cooperativa Ambiental Reciclar Para Brilhar Angola. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
