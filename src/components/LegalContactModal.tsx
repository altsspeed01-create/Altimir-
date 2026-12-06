import { useEffect } from 'react';
import {
  X,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  FileText,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { LegalModalType, PageId } from '../types';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/cooperativeData';

interface LegalContactModalProps {
  modalType: LegalModalType;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export function LegalContactModal({
  modalType,
  onClose,
  onNavigate,
}: LegalContactModalProps) {
  useEffect(() => {
    if (!modalType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalType, onClose]);

  if (!modalType) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-lg w-full p-6 md:p-8 soft-shadow border border-outline-variant/40 text-on-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
              {modalType === 'privacidade' && <ShieldCheck className="w-5 h-5" />}
              {modalType === 'termos' && <FileText className="w-5 h-5" />}
              {modalType === 'contactos' && <Phone className="w-5 h-5" />}
            </div>
            <h2 id="modal-title" className="font-display text-xl font-bold text-primary">
              {modalType === 'privacidade' && 'Política de Privacidade'}
              {modalType === 'termos' && 'Termos de Serviço'}
              {modalType === 'contactos' && 'Contactos da Cooperativa'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {modalType === 'privacidade' && (
          <div className="space-y-4 text-sm text-on-surface-variant leading-relaxed">
            <p>
              A Cooperativa Ambiental Reciclar Para Brilhar Angola recolhe apenas os dados
              estritamente necessários (nome, contacto telefónico, zona de residência e plano
              escolhido) para coordenar a entrega de contentores e a recolha regular de resíduos.
            </p>
            <p>
              Os seus dados não são partilhados com terceiros alheios à operação logística da
              cooperativa e podem ser atualizados ou removidos a qualquer momento mediante pedido
              junto da nossa equipa de apoio ao associado.
            </p>
          </div>
        )}

        {modalType === 'termos' && (
          <div className="space-y-4 text-sm text-on-surface-variant leading-relaxed">
            <p>
              Os planos residenciais e comerciais têm periodicidade mensal, com calendário de
              recolha definido segundo a zona (3x por semana às segundas, quartas e sextas, ou
              recolha diária de segunda a sábado).
            </p>
            <p>
              Para estabelecimentos comerciais de pequeno porte (como bares), os valores podem ser
              ajustados após avaliação presencial de volume pela equipa técnica da cooperativa.
            </p>
          </div>
        )}

        {modalType === 'contactos' && (
          <div className="space-y-4">
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Fale diretamente com a nossa equipa operacional em Luanda para esclarecer dúvidas sobre
              rotas, horários ou adesões comerciais.
            </p>
            <div className="space-y-3 bg-surface-container-low rounded-xl p-4 border border-outline-variant/30">
              <div className="flex items-center gap-3 text-sm text-on-surface">
                <Phone className="w-4 h-4 text-secondary shrink-0" />
                <span className="font-medium tabular-nums">
                  {WHATSAPP_DISPLAY} · Seg–Sáb, 07:30–17:00
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-on-surface">
                <Mail className="w-4 h-4 text-secondary shrink-0" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-secondary underline-offset-2 hover:underline transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-on-surface">
                <MapPin className="w-4 h-4 text-secondary shrink-0" />
                <span>Zango 3, Município de Viana · Luanda, Angola</span>
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  'Olá! Gostaria de falar com a Cooperativa Ambiental Reciclar Para Brilhar Angola.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary font-display font-bold text-sm px-6 py-3 rounded-full hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar Mensagem no WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('como-aderir');
                }}
                className="w-full inline-flex items-center justify-center gap-2 border border-primary text-primary font-display font-bold text-sm px-6 py-3 rounded-full hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                <span>Preencher Formulário de Adesão</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
