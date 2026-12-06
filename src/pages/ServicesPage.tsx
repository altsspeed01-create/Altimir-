import {
  Home,
  CheckCircle2,
  Utensils,
  AlertTriangle,
  Store,
  Recycle,
  Package,
  ArrowRight,
  MessageCircle,
  CreditCard,
} from 'lucide-react';
import { OnboardingPlanId } from '../types';
import { ASSET_PATHS, PAYMENT_METHODS, buildWhatsAppUrl } from '../data/cooperativeData';
import { ResilientImage } from '../components/ResilientImage';

interface ServicesPageProps {
  onSelectPlan: (plan: OnboardingPlanId, detail?: string) => void;
}

export function ServicesPage({ onSelectPlan }: ServicesPageProps) {
  return (
    <div className="animate-page-enter py-12 md:py-20 max-w-[1280px] mx-auto px-5 md:px-20 w-full flex flex-col gap-16 md:gap-24">
      {/* Header Section */}
      <section className="text-center max-w-3xl mx-auto space-y-5">
        <h1
          className="font-display text-primary text-3xl md:text-[56px] md:leading-[64px] font-extrabold tracking-[-0.02em]"
          style={{ textWrap: 'balance' }}
        >
          Nossos Serviços de <span className="text-secondary">Recolha</span>
        </h1>
        <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
          Soluções profissionais e sustentáveis de gestão de resíduos adaptadas para residências,
          comércio e restauração em Angola.
        </p>
      </section>

      {/* Bento Grid Layout for Services */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Planos Residenciais */}
        <div className="md:col-span-12 lg:col-span-7 space-y-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
              <Home className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-primary text-xl md:text-[28px] font-semibold">
              Planos Residenciais
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Plano Económico */}
            <div className="bg-surface-container-lowest rounded-xl p-8 soft-shadow border border-outline-variant/50 hover:border-secondary transition-colors flex flex-col">
              <div className="mb-4">
                <h3 className="font-display text-2xl font-semibold text-primary">
                  Plano Económico
                </h3>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-display text-[40px] leading-[48px] font-bold text-secondary tabular-nums">
                    3.500
                  </span>
                  <span className="text-on-surface-variant font-display text-sm font-semibold">
                    Kz/mês
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-on-surface-variant">Recolha 3x por semana</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-on-surface-variant">Segundas, Quartas e Sextas</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() =>
                  onSelectPlan('residencial-economico', 'Plano Económico Residencial (3.500 Kz/mês)')
                }
                className="w-full py-3 px-6 rounded-full border-2 border-primary text-primary font-display text-sm font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                Selecionar Plano
              </button>
            </div>

            {/* Plano Completo */}
            <div className="bg-primary rounded-xl p-8 soft-shadow relative overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 bg-secondary text-on-secondary px-4 py-1 rounded-bl-lg font-display text-xs font-semibold">
                Recomendado
              </div>
              <div className="mb-4 relative z-10">
                <h3 className="font-display text-2xl font-semibold text-on-primary">
                  Plano Completo
                </h3>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-display text-[40px] leading-[48px] font-bold text-secondary-fixed tabular-nums">
                    5.000
                  </span>
                  <span className="text-inverse-primary font-display text-sm font-semibold">
                    Kz/mês
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow relative z-10">
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-secondary-fixed shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-primary-fixed">Recolha diária</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-secondary-fixed shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-primary-fixed">Segunda a Sábado</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() =>
                  onSelectPlan('residencial-completo', 'Plano Completo Residencial (5.000 Kz/mês)')
                }
                className="w-full py-3 px-6 rounded-full bg-secondary text-on-secondary font-display text-sm font-semibold hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors relative z-10 cursor-pointer whitespace-nowrap"
              >
                Selecionar Plano
              </button>
            </div>
          </div>
        </div>

        {/* Setor Comercial e Alimentação */}
        <div className="md:col-span-12 lg:col-span-5 bg-surface-container-lowest rounded-xl p-8 soft-shadow border border-outline-variant/50 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary shrink-0">
                <Utensils className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="font-display text-primary text-xl md:text-2xl font-semibold">
                Restaurantes
              </h2>
            </div>

            <p className="text-on-surface-variant mb-6 leading-relaxed">
              Plano Único para Restaurantes, Cantinas e Hamburguerias com elevada produção de
              resíduos orgânicos.
            </p>

            <div className="bg-surface-container-low rounded-lg p-6 mb-8 border border-secondary/30">
              <div className="flex items-baseline gap-1.5 mb-2">
                <span className="font-display text-[32px] font-bold text-primary tabular-nums">
                  20.000
                </span>
                <span className="text-on-surface-variant font-display text-sm font-semibold">
                  Kz/mês
                </span>
              </div>
              <div className="flex items-center gap-2 text-secondary font-display text-sm font-semibold">
                <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Recolha Diária Obrigatória</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onSelectPlan(
                'comercial',
                'Restaurantes e Restauração (20.000 Kz/mês · Recolha Diária)',
              )
            }
            className="w-full py-3 px-6 rounded-full bg-primary text-on-primary font-display text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
          >
            Solicitar Orçamento
          </button>
        </div>

        {/* Lojas e Comércio Geral */}
        <div className="md:col-span-12 bg-surface-container-lowest rounded-xl p-8 soft-shadow border border-outline-variant/50">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
              <Store className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-primary text-xl md:text-[28px] font-semibold">
              Lojas e Comércio Geral
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Comércio Económica */}
            <button
              type="button"
              onClick={() =>
                onSelectPlan('comercial', 'Lojas & Comércio — Opção Económica (15.000 Kz/mês)')
              }
              className="flex justify-between items-center gap-4 p-6 bg-background rounded-lg border border-outline-variant/35 hover:border-primary transition-colors text-left cursor-pointer group"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-primary mb-1 group-hover:text-primary-container transition-colors">
                  Opção Económica
                </h3>
                <p className="text-on-surface-variant">Recolha 3x por semana</p>
                <span className="inline-flex items-center gap-1 text-xs font-display font-semibold text-primary mt-3">
                  <span>Selecionar plano</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
              <div className="text-right shrink-0">
                <div className="font-display text-2xl font-bold text-primary tabular-nums">
                  15.000 Kz
                </div>
                <div className="text-on-surface-variant text-sm">/mês</div>
              </div>
            </button>

            {/* Comércio Premium */}
            <button
              type="button"
              onClick={() =>
                onSelectPlan('comercial', 'Lojas & Comércio — Opção Premium (25.000 Kz/mês)')
              }
              className="flex justify-between items-center gap-4 p-6 bg-primary-fixed/25 rounded-lg border border-primary/25 hover:border-secondary transition-colors text-left cursor-pointer group"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-primary mb-1 group-hover:text-secondary transition-colors">
                  Opção Premium
                </h3>
                <p className="text-on-surface-variant">Recolha diária (segunda a sábado)</p>
                <span className="inline-flex items-center gap-1 text-xs font-display font-semibold text-secondary mt-3">
                  <span>Selecionar plano</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
              <div className="text-right shrink-0">
                <div className="font-display text-2xl font-bold text-primary tabular-nums">
                  25.000 Kz
                </div>
                <div className="text-on-surface-variant text-sm">/mês</div>
              </div>
            </button>
          </div>
        </div>

        {/* Comercialização de Baldes e Sacos */}
        <div className="md:col-span-12 relative rounded-xl overflow-hidden mt-4 border border-primary/15">
          <div className="absolute inset-0 z-0 opacity-25">
            <ResilientImage
              src={ASSET_PATHS.pelletsTexture}
              alt="Grânulos de plástico verde reciclado"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 bg-primary/90 backdrop-blur-md p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="font-display text-on-primary mb-3 text-xl md:text-[28px] font-semibold">
                Comercialização de Baldes e Sacos
              </h2>
              <p className="text-primary-fixed text-sm md:text-lg leading-relaxed">
                Disponibilizamos baldes resistentes e sacos apropriados para acondicionamento e
                separação de resíduos em residências, condomínios e estabelecimentos comerciais.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 w-full lg:w-auto shrink-0">
              <div className="flex items-center gap-3 bg-surface/10 rounded-lg p-4 backdrop-blur-sm border border-surface/20">
                <Package className="w-7 h-7 text-secondary-fixed shrink-0" aria-hidden="true" />
                <span className="text-on-primary font-display text-sm font-semibold whitespace-nowrap">
                  Baldes de Recolha
                </span>
              </div>
              <div className="flex items-center gap-3 bg-surface/10 rounded-lg p-4 backdrop-blur-sm border border-surface/20">
                <Recycle className="w-7 h-7 text-secondary-fixed shrink-0" aria-hidden="true" />
                <span className="text-on-primary font-display text-sm font-semibold whitespace-nowrap">
                  Sacos Reforçados
                </span>
              </div>
              <a
                href={buildWhatsAppUrl(
                  'Olá! Gostaria de encomendar baldes e sacos de recolha da Cooperativa Reciclar Para Brilhar Angola.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-secondary-fixed text-on-secondary-fixed font-display text-sm font-bold px-6 py-4 rounded-lg hover:bg-secondary hover:text-on-secondary transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Encomendar via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Formas de Pagamento */}
      <section className="bg-surface-container-low rounded-xl px-6 py-5 border border-outline-variant/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-fixed/60 flex items-center justify-center text-primary shrink-0">
            <CreditCard className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-primary">Formas de Pagamento</h3>
            <p className="text-sm text-on-surface-variant">
              Mensalidades e encomendas pagas com comodidade e confirmação imediata.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm font-display font-semibold text-primary">
          {PAYMENT_METHODS.map((method, index) => (
            <span key={method} className="inline-flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden="true" className="text-outline">
                  ·
                </span>
              )}
              <span>{method}</span>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
