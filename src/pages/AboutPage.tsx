import {
  Leaf,
  Target,
  Eye,
  Handshake,
  Home,
  Store,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="animate-page-enter">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 relative px-5 md:px-20 max-w-[1280px] mx-auto text-center">
        <div className="inline-flex items-center gap-2 text-secondary font-display text-sm font-semibold mb-5">
          <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Conheça a Nossa História</span>
        </div>

        <h1
          className="font-display text-primary tracking-tight mb-6 text-3xl md:text-5xl lg:text-[56px] lg:leading-[64px] font-extrabold max-w-3xl mx-auto"
          style={{ textWrap: 'balance' }}
        >
          Sobre a Nossa Cooperativa
        </h1>

        <p className="mt-4 max-w-3xl mx-auto text-on-surface-variant leading-relaxed text-base md:text-xl">
          Nascida do desejo de transformar Angola através da sustentabilidade, a Cooperativa
          Reciclar Para Brilhar tem trabalhado incansavelmente para educar, recolher e reciclar. A
          nossa história é construída por cada cidadão que decide fazer a diferença, um resíduo de
          cada vez.
        </p>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="py-16 bg-surface-container-low/70 backdrop-blur-sm border-y border-outline-variant/20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-20">
          <div className="text-center mb-14">
            <h2
              className="font-display font-bold text-primary text-2xl md:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              O Nosso Propósito
            </h2>
            <p className="mt-3 text-on-surface-variant max-w-2xl mx-auto text-base md:text-lg">
              Os pilares que guiam a nossa ação diária em prol de um ambiente mais limpo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Missão */}
            <div className="bg-surface-container-lowest rounded-2xl p-8 soft-shadow border border-outline-variant/25 text-center transition-transform duration-200 hover:-translate-y-1">
              <div className="w-16 h-16 mx-auto bg-primary-fixed/50 rounded-full flex items-center justify-center mb-6 text-primary-container">
                <Target className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-primary mb-4">Missão</h3>
              <p className="text-on-surface-variant text-base leading-relaxed">
                Implementar práticas sustentáveis de gestão de resíduos, fomentando a educação
                ambiental e contribuindo ativamente para comunidades mais limpas e saudáveis.
              </p>
            </div>

            {/* Visão */}
            <div className="bg-surface-container-lowest rounded-2xl p-8 soft-shadow border border-outline-variant/25 text-center transition-transform duration-200 hover:-translate-y-1">
              <div className="w-16 h-16 mx-auto bg-secondary/10 rounded-full flex items-center justify-center mb-6 text-secondary">
                <Eye className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-primary mb-4">Visão</h3>
              <p className="text-on-surface-variant text-base leading-relaxed">
                Ser a principal referência em sustentabilidade e reciclagem em Angola, inspirando
                uma mudança cultural profunda na forma como a sociedade lida com o meio ambiente.
              </p>
            </div>

            {/* Valores */}
            <div className="bg-surface-container-lowest rounded-2xl p-8 soft-shadow border border-outline-variant/25 text-center transition-transform duration-200 hover:-translate-y-1">
              <div className="w-16 h-16 mx-auto bg-primary-fixed/50 rounded-full flex items-center justify-center mb-6 text-primary-container">
                <Handshake className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-primary mb-4">Valores</h3>
              <p className="text-on-surface-variant text-base leading-relaxed">
                Sustentabilidade, Transparência, Compromisso Social, Inovação Ambiental e
                Empoderamento das comunidades locais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços Detalhados */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-20">
          <div className="text-center mb-14">
            <h2
              className="font-display font-bold text-primary text-2xl md:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Os Nossos Serviços
            </h2>
            <p className="mt-3 text-on-surface-variant max-w-2xl mx-auto text-base md:text-lg">
              Soluções integradas de gestão de resíduos para cada necessidade.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Residencial */}
            <div className="bg-surface-container-lowest rounded-3xl overflow-hidden soft-shadow border border-outline-variant/30">
              <div className="bg-primary-container p-8 text-on-primary">
                <div className="flex items-center gap-4 mb-3">
                  <Home className="w-7 h-7" aria-hidden="true" />
                  <h3 className="font-display font-bold text-xl md:text-2xl">
                    Serviço Residencial
                  </h3>
                </div>
                <p className="text-primary-fixed">
                  Para famílias e condomínios que procuram comodidade e responsabilidade ambiental.
                </p>
              </div>
              <div className="p-8">
                <p className="text-on-surface-variant mb-6 leading-relaxed">
                  O nosso serviço residencial foi desenhado para facilitar a reciclagem no conforto
                  do seu lar. Fornecemos os contentores adequados e garantimos uma recolha regular,
                  assegurando que o lixo doméstico é encaminhado para os canais de reciclagem
                  corretos, evitando a acumulação e a poluição local.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-on-surface">
                      Recolha programada (3x por semana ou diária)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-on-surface">Apoio ao cliente dedicado</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Comercial */}
            <div className="bg-surface-container-lowest rounded-3xl overflow-hidden soft-shadow border border-outline-variant/30">
              <div className="bg-secondary p-8 text-on-secondary">
                <div className="flex items-center gap-4 mb-3">
                  <Store className="w-7 h-7" aria-hidden="true" />
                  <h3 className="font-display font-bold text-xl md:text-2xl">Serviço Comercial</h3>
                </div>
                <p className="text-on-secondary/90">
                  Para estabelecimentos e empresas comprometidas com a sustentabilidade.
                </p>
              </div>
              <div className="p-8">
                <p className="text-on-surface-variant mb-6 leading-relaxed">
                  Entendemos que diferentes negócios geram diferentes tipos e volumes de resíduos.
                  Oferecemos planos adaptados para restaurantes, lojas, escritórios e pequenas
                  indústrias, garantindo o cumprimento das normas ambientais e promovendo a imagem
                  verde da sua empresa.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-on-surface">
                      Planos escaláveis consoante o volume de resíduos
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-on-surface">
                      Gestão de resíduos orgânicos e recicláveis secos
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-on-surface">
                      Certificado mensal de reciclagem para a sua empresa
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 mb-8">
        <div className="max-w-4xl mx-auto text-center px-5">
          <h2
            className="font-display font-bold text-primary mb-4 text-2xl md:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Faça Parte da Mudança
          </h2>
          <p className="text-on-surface-variant mb-8 text-base md:text-lg">
            Junte-se a nós hoje e ajude a construir uma Angola mais verde para as futuras gerações.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('como-aderir')}
            className="inline-flex items-center justify-center bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed hover:text-on-secondary font-display font-bold text-lg py-4 px-10 rounded-full transition-colors duration-200 shadow-lg gap-3 cursor-pointer"
          >
            <span>Aderir Agora</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
