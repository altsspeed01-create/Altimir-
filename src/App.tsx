import { useEffect, useState } from 'react';
import { LegalModalType, OnboardingPlanId, PageId } from './types';
import { ASSET_PATHS } from './data/cooperativeData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LegalContactModal } from './components/LegalContactModal';
import { ResilientImage } from './components/ResilientImage';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { CoveragePage } from './pages/CoveragePage';
import { JoinPage } from './pages/JoinPage';
import { DrivePage } from './pages/DrivePage';

const VALID_PAGES: PageId[] = ['inicio', 'sobre', 'servicos', 'cobertura', 'como-aderir', 'drive'];

const PAGE_TITLES: Record<PageId, string> = {
  inicio: 'Reciclar Para Brilhar Angola - Cooperativa Ambiental',
  sobre: 'Sobre Nós - Reciclar Para Brilhar',
  servicos: 'Serviços - Reciclar Para Brilhar',
  cobertura: 'Cobertura - Reciclar Para Brilhar Angola',
  'como-aderir': 'Como Aderir - Reciclar Para Brilhar',
  drive: 'Google Drive - Reciclar Para Brilhar Angola',
};

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'inicio';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());
  const [selectedPlan, setSelectedPlan] = useState<OnboardingPlanId>('residencial-completo');
  const [selectedPlanDetail, setSelectedPlanDetail] = useState<string | undefined>(undefined);
  const [selectedZone, setSelectedZone] = useState<string | undefined>(undefined);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  const navigate = (page: PageId) => {
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPlan = (plan: OnboardingPlanId, detail?: string) => {
    setSelectedPlan(plan);
    setSelectedPlanDetail(detail);
    navigate('como-aderir');
  };

  const handleSelectZoneForOnboarding = (zoneId: string) => {
    setSelectedZone(zoneId);
    navigate('como-aderir');
  };

  return (
    <div className="min-h-screen flex flex-col relative text-on-surface">
      {/* Animated Ambient Rotating Background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[-2] pointer-events-none overflow-hidden bg-surface"
      >
        <ResilientImage
          src={ASSET_PATHS.ambientEmblem}
          alt=""
          className="animated-bg-layer opacity-[0.15] mix-blend-multiply"
        />
      </div>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[-1] pointer-events-none bg-surface/75 backdrop-blur-[1px]"
      />

      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-grow">
        {currentPage === 'inicio' && (
          <HomePage onNavigate={navigate} onSelectPlan={handleSelectPlan} />
        )}
        {currentPage === 'sobre' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'servicos' && <ServicesPage onSelectPlan={handleSelectPlan} />}
        {currentPage === 'cobertura' && (
          <CoveragePage onSelectZoneForOnboarding={handleSelectZoneForOnboarding} />
        )}
        {currentPage === 'como-aderir' && (
          <JoinPage
            initialPlan={selectedPlan}
            initialPlanDetail={selectedPlanDetail}
            initialZone={selectedZone}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'drive' && <DrivePage />}
      </main>

      <Footer onNavigate={navigate} onOpenLegalModal={setLegalModal} />

      <LegalContactModal
        modalType={legalModal}
        onClose={() => setLegalModal(null)}
        onNavigate={navigate}
      />
    </div>
  );
}
