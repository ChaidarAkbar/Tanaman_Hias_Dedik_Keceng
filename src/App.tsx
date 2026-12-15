import { useEffect, useMemo, useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { CareGuideSection } from './components/CareGuideSection';
import { CatalogSection } from './components/CatalogSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GardenConsultModal } from './components/GardenConsultModal';
import { GardenServicesSection } from './components/GardenServicesSection';
import { Hero } from './components/Hero';
import { PetalBurstLayer } from './components/motion/PetalBurstLayer';
import { ScrollProgress } from './components/motion/ScrollProgress';
import { Navbar } from './components/Navbar';
import { PlantDetailModal } from './components/PlantDetailModal';
import { PlantMarquee } from './components/PlantMarquee';
import { ProfileLocation } from './components/ProfileLocation';
import { ReviewsSection } from './components/ReviewsSection';
import { StatsStrip } from './components/StatsStrip';
import { WhatsAppOrderModal } from './components/WhatsAppOrderModal';
import { useStore } from './hooks/useStore';
import type { Plant } from './types';

function getInitialView(): 'store' | 'admin' {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.startsWith('/admin') || hash === '#admin') {
    return 'admin';
  }
  return 'store';
}

export function App() {
  const {
    plants,
    reviews,
    addPlant,
    updatePlant,
    togglePlantStatus,
    deletePlant,
    addReview,
    resetDemoData,
  } = useStore();

  const [activeView, setActiveView] = useState<'store' | 'admin'>(
    getInitialView,
  );
  const [detailPlant, setDetailPlant] = useState<Plant | null>(null);
  const [orderPlant, setOrderPlant] = useState<Plant | null>(null);
  const [gardenModalOpen, setGardenModalOpen] = useState(false);
  const [gardenModalService, setGardenModalService] = useState<
    string | undefined
  >(undefined);

  useEffect(() => {
    const onPopState = () => {
      setActiveView(getInitialView());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const totalAvailable = useMemo(
    () => plants.filter((p) => p.status === 'Tersedia').length,
    [plants],
  );

  const avgRating = useMemo(
    () =>
      reviews.length > 0
        ? reviews.reduce((acc, item) => acc + item.rating, 0) / reviews.length
        : 5,
    [reviews],
  );

  const openAdmin = () => {
    setActiveView('admin');
    window.history.pushState({}, '', '/admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToStore = (sectionId?: string) => {
    setActiveView('store');
    window.history.pushState({}, '', '/');
    window.setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleOpenGardenConsult = (serviceTitle?: string) => {
    setGardenModalService(serviceTitle);
    setGardenModalOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F1] text-[#1C2620]">
      <ScrollProgress />
      <Navbar
        activeView={activeView}
        onOpenAdmin={openAdmin}
        onBackToStore={backToStore}
      />

      <main className="flex-1 overflow-x-clip">
        {activeView === 'admin' ? (
          <AdminPanel
            plants={plants}
            onAddPlant={addPlant}
            onUpdatePlant={updatePlant}
            onToggleStatus={togglePlantStatus}
            onDeletePlant={deletePlant}
            onResetDemoData={resetDemoData}
            onBackToStore={() => backToStore('katalog')}
          />
        ) : (
          <>
            <Hero
              totalAvailable={totalAvailable}
              avgRating={avgRating}
              onJumpToCatalog={() => {
                document
                  .getElementById('katalog')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              onOpenGardenConsult={() => handleOpenGardenConsult()}
            />

            <StatsStrip totalPlants={plants.length} avgRating={avgRating} />

            <ProfileLocation />

            <PlantMarquee />

            <CatalogSection
              plants={plants}
              onViewDetail={setDetailPlant}
              onOrderWhatsApp={setOrderPlant}
            />

            <GardenServicesSection onOpenConsult={handleOpenGardenConsult} />

            <CareGuideSection />

            <ReviewsSection reviews={reviews} onAddReview={addReview} />
          </>
        )}
      </main>

      <Footer onOpenAdmin={openAdmin} />

      {activeView === 'store' && <FloatingWhatsApp />}
      <PetalBurstLayer />

      {/* Interactive Modals */}
      <PlantDetailModal
        plant={detailPlant}
        onClose={() => setDetailPlant(null)}
        onOrderWhatsApp={(plant) => setOrderPlant(plant)}
      />

      <WhatsAppOrderModal
        plant={orderPlant}
        onClose={() => setOrderPlant(null)}
      />

      <GardenConsultModal
        isOpen={gardenModalOpen}
        initialService={gardenModalService}
        onClose={() => setGardenModalOpen(false)}
      />
    </div>
  );
}

export default App;
