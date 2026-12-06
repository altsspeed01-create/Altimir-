import {
  Leaf,
  Recycle,
  Users,
  Globe,
  Home,
  Store,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { OnboardingPlanId, PageId } from '../types';
import { ASSET_PATHS } from '../data/cooperativeData';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectPlan: (plan: OnboardingPlanId, detail?: string) => void;
}

export function HomePage({ onNavigate, onSelectPlan }: HomePageProps) {
  return (
    <div className="animate-page-enter">
      {/* Hero Section */}
      <section className="relative pt-14 md:pt-24 pb-16 md:pb-24 px-5 md:px-20 max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center lg:items-stretch gap-12">
        <div className="flex-1 flex flex-col justify-center items-start gap-6 z-10">
          <div className="inline-flex items-center gap-2 text-secondary font-display text-sm font-semibold tracking-wide">
            <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Compromisso Ambiental · Luanda, Angola</span>
          </div>

          <h1
            className="font-display text-primary max-w-2xl leading-[1.12] tracking-[-0.02em] font-extrabold text-[clamp(2.25rem,4.2vw,3.5rem)]"
            style={{ textWrap: 'balance' }}
          >
            Transformando Angola, Um Resíduo de Cada Vez.
          </h1>

          <p className="text-on-surface-variant max-w-xl text-base md:text-lg leading-relaxed">
            Junte-se à Cooperativa Ambiental Reciclar Para Brilhar Angola. Oferecemos soluções
            profissionais de recolha de resíduos para residências e empresas, promovendo um ambiente
            limpo e sustentável.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onNavigate('como-aderir')}
              className="inline-flex items-center justify-center gap-2 bg-secondary-fixed text-on-secondary-fixed font-display px-8 py-4 rounded-full hover:bg-secondary hover:text-on-secondary transition-colors duration-200 shadow-md font-bold text-base md:text-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Aderir Agora</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('sobre')}
              className="inline-flex items-center justify-center border-2 border-primary text-primary font-display px-8 py-4 rounded-full hover:bg-primary/5 transition-colors duration-200 font-bold text-base md:text-lg bg-surface/70 backdrop-blur-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              Saber Mais
            </button>
          </div>
        </div>

        <div className="flex-1 relative w-full min-h-[340px] md:min-h-[500px] rounded-3xl overflow-hidden ambient-shadow border border-outline-variant/25">
          <ResilientImage
            src={ASSET_PATHS.heroAngola}
            alt="Ambiente urbano limpo e verde em Angola com contentores de reciclagem sob céu azul"
            fallbackTitle="Recolha Seletiva em Luanda"
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/65 via-primary/10 to-transparent pointer-events-none" />
        </div>
      </section>

      {/* A Nossa Missão Section */}
      <section className="bg-surface-container-low/85 backdrop-blur-sm py-16 md:py-24 border-y border-outline-variant/20">
        <div className="px-5 md:px-20 max-w-[1280px] mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2
              className="font-display text-primary mb-5 text-2xl md:text-[40px] md:leading-[48px] font-bold tracking-[-0.01em]"
              style={{ textWrap: 'balance' }}
            >
              A Nossa Missão
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
              A Cooperativa Ambiental Reciclar Para Brilhar Angola dedica-se a implementar práticas
              sustentáveis de gestão de resíduos, fomentando a educação ambiental e contribuindo
              ativamente para comunidades mais limpas, saudáveis e prósperas em Angola.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest/95 backdrop-blur-md p-8 rounded-2xl ambient-shadow border border-outline-variant/25 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <Recycle className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary mb-3">
                Recolha Eficiente
              </h3>
              <p className="text-on-surface-variant text-base leading-relaxed">
                Serviços regulares e fiáveis garantindo que os resíduos são devidamente encaminhados.
              </p>
            </div>

            <div className="bg-surface-container-lowest/95 backdrop-blur-md p-8 rounded-2xl ambient-shadow border border-outline-variant/25 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center mb-6 text-secondary">
                <Users className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary mb-3">
                Impacto Social
              </h3>
              <p className="text-on-surface-variant text-base leading-relaxed">
                Criação de empregos verdes e empoderamento de comunidades locais através da
                cooperativa.
              </p>
            </div>

            <div className="bg-surface-container-lowest/95 backdrop-blur-md p-8 rounded-2xl ambient-shadow border border-outline-variant/25 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-tertiary-container/10 flex items-center justify-center mb-6 text-tertiary-container">
                <Globe className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary mb-3">
                Sustentabilidade
              </h3>
              <p className="text-on-surface-variant text-base leading-relaxed">
                Compromisso de longo prazo com a proteção dos ecossistemas angolanos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Planos de Serviço Section */}
      <section className="py-16 md:py-24 px-5 md:px-20 max-w-[1280px] mx-auto relative z-10">
        <div className="text-center mb-14">
          <h2
            className="font-display text-primary mb-4 text-2xl md:text-[40px] md:leading-[48px] font-bold tracking-[-0.01em]"
            style={{ textWrap: 'balance' }}
          >
            Planos de Serviço
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-base md:text-lg">
            Opções flexíveis adaptadas às necessidades da sua casa ou negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Residencial */}
          <div className="bg-surface-container-lowest/95 backdrop-blur-md rounded-3xl overflow-hidden ambient-shadow border border-surface-variant flex flex-col">
            <div className="bg-primary p-8 text-on-primary">
              <div className="flex items-center gap-3 mb-2">
                <Home className="w-7 h-7" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold">Residencial</h3>
              </div>
              <p className="text-on-primary/80">Para famílias e condomínios</p>
            </div>

            <div className="p-8 space-y-6 flex-grow flex flex-col justify-between">
              <div className="space-y-6">
                {/* Económico */}
                <button
                  type="button"
                  onClick={() =>
                    onSelectPlan('residencial-economico', 'Plano Económico Residencial (3.500 Kz/mês)')
                  }
                  className="w-full text-left p-6 rounded-2xl bg-surface-container-low/70 border border-outline-variant/40 hover:border-primary transition-colors cursor-pointer group"
                >
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <h4 className="font-display text-lg font-semibold text-primary group-hover:text-primary-container transition-colors">
                      Plano Económico
                    </h4>
                    <span className="font-display font-bold text-lg text-secondary tabular-nums whitespace-nowrap">
                      3.500 Kz
                      <span className="text-sm font-normal text-on-surface-variant">/mês</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-on-surface-variant text-sm md:text-base">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                    <span>Recolha 3x por semana (Seg, Qua, Sex)</span>
                  </div>
                </button>

                {/* Completo */}
                <button
                  type="button"
                  onClick={() =>
                    onSelectPlan('residencial-completo', 'Plano Completo Residencial (5.000 Kz/mês)')
                  }
                  className="w-full text-left p-6 rounded-2xl bg-surface-container-low border border-primary/25 hover:border-secondary transition-colors relative overflow-hidden cursor-pointer group"
                >
                  <div className="absolute top-0 right-0 bg-secondary text-on-secondary text-xs font-display font-bold px-3.5 py-1 rounded-bl-xl">
                    Recomendado
                  </div>
                  <div className="flex justify-between items-start gap-4 mb-4 pt-2 sm:pt-0">
                    <h4 className="font-display text-lg font-semibold text-primary group-hover:text-secondary transition-colors">
                      Plano Completo
                    </h4>
                    <span className="font-display font-bold text-lg text-secondary tabular-nums whitespace-nowrap">
                      5.000 Kz
                      <span className="text-sm font-normal text-on-surface-variant">/mês</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-on-surface-variant text-sm md:text-base">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                    <span>Recolha de Segunda a Sábado</span>
                  </div>
                </button>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('servicos')}
                  className="text-sm font-display font-bold text-primary hover:text-secondary inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Ver detalhes completos dos planos</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Comercial */}
          <div className="bg-surface-container-lowest/95 backdrop-blur-md rounded-3xl overflow-hidden ambient-shadow border border-surface-variant flex flex-col">
            <div className="bg-secondary p-8 text-on-secondary">
              <div className="flex items-center gap-3 mb-2">
                <Store className="w-7 h-7" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold">Comercial</h3>
              </div>
              <p className="text-on-secondary/85">Para estabelecimentos e empresas</p>
            </div>

            <div className="p-8 space-y-4">
              <button
                type="button"
                onClick={() =>
                  onSelectPlan('comercial', 'Restaurantes (20.000 Kz/mês · Segunda a Sábado)')
                }
                className="w-full text-left p-4 rounded-xl flex justify-between items-start gap-4 bg-surface-container-low/70 border border-outline-variant/35 hover:border-secondary transition-colors cursor-pointer"
              >
                <div>
                  <h4 className="font-display text-base font-semibold text-primary">
                    Restaurantes
                  </h4>
                  <p className="text-sm text-on-surface-variant mt-1">
                    Estabelecimentos de comida (ex: hamburgaria, rolotes de comida, bares,
                    armazenamento de comida ou bebida, etc...)
                  </p>
                  <p className="text-xs text-on-surface-variant mt-2 italic">Segunda a Sábado</p>
                  <p className="text-xs text-on-surface-variant mt-1 opacity-85">
                    OBS: os bares dependendo da sua dimensão caso for de pequeno porte, ainda terá
                    margem de negociação
                  </p>
                </div>
                <span className="font-display text-primary font-bold tabular-nums whitespace-nowrap shrink-0">
                  20.000 Kz
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onSelectPlan('comercial', 'Cantinas (10.000 Kz/mês · Segunda a Sábado)')
                }
                className="w-full text-left p-4 rounded-xl flex justify-between items-start gap-4 bg-surface-container-low/70 border border-outline-variant/35 hover:border-secondary transition-colors cursor-pointer"
              >
                <div>
                  <h4 className="font-display text-base font-semibold text-primary">Cantinas</h4>
                  <p className="text-sm text-on-surface-variant mt-1">
                    Plano único de coleta pois produzem lixo todos os dias
                  </p>
                  <p className="text-xs text-on-surface-variant mt-1">Segunda a Sábado</p>
                </div>
                <span className="font-display text-primary font-bold tabular-nums whitespace-nowrap shrink-0">
                  10.000 Kz
                </span>
              </button>

              <div className="p-5 rounded-xl bg-surface-container-low/70 border border-outline-variant/35">
                <h4 className="font-display text-base font-semibold text-primary mb-3">Lojas</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPlan('comercial', 'Lojas Económico (15.000 Kz/mês · 3x por semana)')
                    }
                    className="bg-surface-container-lowest p-3.5 rounded-lg text-center border border-outline-variant/30 hover:border-primary transition-colors cursor-pointer"
                  >
                    <p className="font-display text-sm font-semibold text-on-surface-variant mb-1">
                      Económico
                    </p>
                    <p className="font-display text-primary text-base font-bold tabular-nums">
                      15.000 Kz
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1 opacity-85">
                      Recolha 3x por semana (Seg, Qua, Sex)
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPlan('comercial', 'Lojas Completo (25.000 Kz/mês · Seg a Sáb)')
                    }
                    className="bg-surface-container-lowest p-3.5 rounded-lg text-center border border-secondary/35 hover:border-secondary transition-colors cursor-pointer"
                  >
                    <p className="font-display text-sm font-semibold text-on-surface-variant mb-1">
                      Completo
                    </p>
                    <p className="font-display text-secondary text-base font-bold tabular-nums">
                      25.000 Kz
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1 opacity-85">
                      Recolha de Segunda a Sábado
                    </p>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
