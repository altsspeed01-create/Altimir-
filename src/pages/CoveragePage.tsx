import { useState } from 'react';
import {
  MapPin,
  Map as MapIcon,
  Building2,
  TrendingUp,
  CheckCircle2,
  X,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { CoverageZone } from '../types';
import {
  ASSET_PATHS,
  COVERAGE_ZONES,
  FUTURE_EXPANSION_AREAS,
} from '../data/cooperativeData';
import { ResilientImage } from '../components/ResilientImage';

interface CoveragePageProps {
  onSelectZoneForOnboarding: (zoneId: string) => void;
}

export function CoveragePage({ onSelectZoneForOnboarding }: CoveragePageProps) {
  const [mapOpen, setMapOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState<CoverageZone>(COVERAGE_ZONES[0]);

  const handleCardSelect = (zone: CoverageZone) => {
    setSelectedZone(zone);
    setMapOpen(true);
  };

  return (
    <div className="animate-page-enter relative z-10 w-full max-w-[1280px] mx-auto px-5 md:px-20 pt-14 md:pt-20 pb-16 md:pb-24">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <h1
          className="font-display text-primary mb-5 text-3xl md:text-[56px] md:leading-[64px] font-extrabold tracking-[-0.02em]"
          style={{ textWrap: 'balance' }}
        >
          Onde Atuamos
        </h1>
        <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
          Descubra as áreas atualmente cobertas pela nossa rede de recolha seletiva e os nossos
          planos para o futuro. Juntos, estamos a construir uma Luanda mais sustentável.
        </p>
      </section>

      {/* Current Coverage Areas */}
      <section className="mb-16 md:mb-24">
        <div className="flex items-center gap-3 mb-8">
          <MapPin className="w-7 h-7 text-secondary shrink-0" aria-hidden="true" />
          <h2 className="font-display text-primary text-xl md:text-[28px] font-semibold">
            Áreas Atuais de Cobertura
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COVERAGE_ZONES.map((zone) => {
            const isSelected = mapOpen && selectedZone.id === zone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => handleCardSelect(zone)}
                className={`text-left rounded-xl p-6 soft-shadow border transition-all duration-200 hover:-translate-y-1 cursor-pointer ${
                  zone.isExpansionHighlight
                    ? 'bg-gradient-to-br from-surface-container-lowest to-surface-container-low'
                    : 'bg-surface-container-lowest'
                } ${
                  isSelected
                    ? 'border-secondary ring-2 ring-secondary/20'
                    : 'border-surface-variant hover:border-primary/40'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      zone.isExpansionHighlight
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'bg-primary-container text-primary-fixed'
                    }`}
                  >
                    {zone.isExpansionHighlight ? (
                      <Building2 className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <MapIcon className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-primary mb-1">
                      {zone.name}
                    </h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">
                      {zone.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="mb-16 md:mb-24 rounded-2xl overflow-hidden soft-shadow relative min-h-[420px] md:h-[460px] w-full bg-surface-container-low border border-surface-variant">
        <ResilientImage
          src={ASSET_PATHS.luandaMap}
          alt="Mapa estilizado de Luanda, Angola destacando os distritos do Zango"
          className={`w-full h-full object-cover absolute inset-0 transition-opacity duration-300 ${
            mapOpen ? 'opacity-90' : 'opacity-35'
          }`}
        />

        {!mapOpen ? (
          <div className="relative z-10 h-full min-h-[420px] flex items-center justify-center bg-surface-variant/40 backdrop-blur-[1px] p-5">
            <div className="text-center p-7 bg-surface-container-lowest rounded-xl soft-shadow border border-outline-variant/30 max-w-sm">
              <div className="w-12 h-12 rounded-full bg-primary-fixed/60 text-primary flex items-center justify-center mx-auto mb-4">
                <MapIcon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-primary mb-2">
                Mapa Interativo
              </h3>
              <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                Visualize as nossas rotas e pontos de recolha em detalhe.
              </p>
              <button
                type="button"
                onClick={() => setMapOpen(true)}
                className="mt-5 border border-primary text-primary px-5 py-2.5 rounded-md font-display text-sm font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                Abrir Mapa
              </button>
            </div>
          </div>
        ) : (
          <div className="relative z-10 h-full min-h-[420px] flex flex-col justify-between p-4 md:p-6">
            {/* Top Map Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 rounded-lg border border-outline-variant/40 soft-shadow flex items-center gap-2 text-xs md:text-sm font-display font-semibold text-primary">
                <MapPin className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span>Rede Zango &amp; Calumbo · Clique num ponto para ver horários</span>
              </div>
              <button
                type="button"
                onClick={() => setMapOpen(false)}
                className="inline-flex items-center gap-1.5 bg-surface-container-lowest/95 backdrop-blur-md px-3.5 py-2 rounded-lg border border-outline-variant/40 text-xs font-display font-semibold text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Fechar Mapa</span>
              </button>
            </div>

            {/* Interactive Zone Pins Overlay */}
            <div className="relative flex-1 my-3 min-h-[200px]">
              {COVERAGE_ZONES.map((zone) => {
                const active = selectedZone.id === zone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZone(zone)}
                    style={{
                      left: `${zone.mapCoords.x}%`,
                      top: `${zone.mapCoords.y}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full font-display text-xs font-bold shadow-md transition-transform duration-150 flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-secondary text-on-secondary scale-110 ring-4 ring-secondary-fixed/50 z-20'
                        : 'bg-primary text-on-primary hover:bg-primary-container z-10'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{zone.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Zone Inspector Drawer */}
            <div className="bg-surface-container-lowest/95 backdrop-blur-md rounded-xl p-4 md:p-5 border border-outline-variant/40 soft-shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
                  <span className="font-display font-bold text-base text-primary">
                    {selectedZone.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums font-medium text-secondary">
                    {selectedZone.ecopontos} pontos de recolha ativos
                  </span>
                </div>
                <p className="text-sm text-on-surface-variant">{selectedZone.focus}</p>
                <div className="flex items-center gap-2 text-xs text-primary font-medium pt-0.5 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
                  <span>{selectedZone.schedule}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectZoneForOnboarding(selectedZone.id)}
                className="inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary font-display text-sm font-bold px-5 py-2.5 rounded-full hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors shrink-0 cursor-pointer whitespace-nowrap"
              >
                <span>Aderir em {selectedZone.name}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Future Expansion */}
      <section className="bg-primary text-on-primary rounded-2xl p-8 md:p-12 soft-shadow flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <TrendingUp
            className="w-9 h-9 text-secondary-container mb-4"
            aria-hidden="true"
          />
          <h2
            className="font-display text-2xl md:text-[40px] md:leading-[48px] font-bold mb-4"
            style={{ textWrap: 'balance' }}
          >
            O Futuro é Sustentável
          </h2>
          <p className="text-primary-fixed-dim mb-6 text-base md:text-lg leading-relaxed">
            A nossa missão não para aqui. Estamos ativamente a planear a expansão das nossas
            operações de recolha ecológica para outras áreas metropolitanas de Luanda num futuro
            próximo.
          </p>
          <ul className="space-y-3 text-base">
            {FUTURE_EXPANSION_AREAS.map((area) => (
              <li key={area} className="flex items-center gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-secondary-fixed shrink-0"
                  aria-hidden="true"
                />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-64 h-64 rounded-full border-4 border-secondary-container/30 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-t-4 border-secondary-container spin-medium" />
            <div className="text-center px-4">
              <div className="font-display text-5xl md:text-[56px] font-extrabold text-secondary-fixed tabular-nums">
                +15
              </div>
              <div className="font-display text-xs font-semibold text-primary-fixed-dim tracking-wider mt-2">
                Bairros Previstos
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
