import {
  Suspense,
  lazy,
  startTransition,
  useEffect,
  useRef,
  useState,
} from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import StoneTypesSection from './components/StoneTypesSection';
import TestimonialsSection from './components/TestimonialsSection';
import StickyMobileCta from './components/StickyMobileCta';
import { STONE_TYPES } from './data/heroData';

const loadBelowFold = () => import('./components/BelowFoldSections');
const loadOrderModal = () => import('./components/OrderModal');
const PolicyModal = lazy(() => import('./components/PolicyModal'));

export default function App() {
  const orderRef = useRef(null);
  const [selectedStoneId, setSelectedStoneId] = useState('kidney');
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [policyTab, setPolicyTab] = useState(null);
  const [BelowFold, setBelowFold] = useState(null);
  const [OrderModalComp, setOrderModalComp] = useState(null);
  const [enableSpeedInsights, setEnableSpeedInsights] = useState(false);

  useEffect(() => {
    const host = window.location.hostname;
    if (host && host !== 'localhost' && host !== '127.0.0.1') {
      startTransition(() => setEnableSpeedInsights(true));
    }

    let cancelled = false;
    loadBelowFold().then((mod) => {
      if (cancelled) return;
      startTransition(() => {
        setBelowFold(() => mod.default);
      });
    });

    const preloadModal = () => {
      loadOrderModal().then((mod) => {
        if (cancelled) return;
        startTransition(() => {
          setOrderModalComp(() => mod.default);
        });
      });
    };

    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(preloadModal, { timeout: 2000 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timer = window.setTimeout(preloadModal, 500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  const selectedStoneLabel =
    STONE_TYPES.find((item) => item.id === selectedStoneId)?.label || '';

  const openOrderModal = () => {
    setOrderModalOpen(true);
    if (!OrderModalComp) {
      loadOrderModal().then((mod) => {
        setOrderModalComp(() => mod.default);
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Header onOpenOrderModal={openOrderModal} />

      <main className="flex-1">
        <HeroSection onOpenOrderModal={openOrderModal} />
        <StoneTypesSection
          selectedType={selectedStoneId}
          onSelectType={(id) => setSelectedStoneId(id)}
          onOpenOrderModal={openOrderModal}
        />
        <TestimonialsSection />
        {BelowFold && (
          <BelowFold
            orderRef={orderRef}
            selectedStoneType={selectedStoneLabel}
            onOpenOrderModal={openOrderModal}
            onOpenPolicy={(tab) => setPolicyTab(tab)}
          />
        )}
      </main>

      <StickyMobileCta
        orderRef={orderRef}
        onOpenOrderModal={openOrderModal}
      />

      {orderModalOpen && OrderModalComp && (
        <OrderModalComp
          selectedStoneType={selectedStoneLabel}
          onClose={() => setOrderModalOpen(false)}
          onOpenPolicy={(tab) => setPolicyTab(tab)}
        />
      )}

      {policyTab && (
        <Suspense fallback={null}>
          <PolicyModal
            activeTab={policyTab}
            onSelectTab={(tab) => setPolicyTab(tab)}
            onClose={() => setPolicyTab(null)}
          />
        </Suspense>
      )}

      {enableSpeedInsights && <SpeedInsights />}
    </div>
  );
}
