import { Suspense, lazy, useRef, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TestimonialsSection from './components/TestimonialsSection';
import StickyMobileCta from './components/StickyMobileCta';

const BelowFoldSections = lazy(() => import('./components/BelowFoldSections'));
const PolicyModal = lazy(() => import('./components/PolicyModal'));
const ThankYouModal = lazy(() => import('./components/ThankYouModal'));

export default function App() {
  const orderRef = useRef(null);
  const [selectedStoneType, setSelectedStoneType] = useState('kidney');
  const [policyTab, setPolicyTab] = useState(null);
  const [completedOrder, setCompletedOrder] = useState(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <TestimonialsSection />
        <Suspense fallback={null}>
          <BelowFoldSections
            orderRef={orderRef}
            selectedStoneType={selectedStoneType}
            onSelectStoneType={(id) => setSelectedStoneType(id)}
            onOpenPolicy={(tab) => setPolicyTab(tab)}
            onOrderSuccess={(order) => setCompletedOrder(order)}
          />
        </Suspense>
      </main>

      <StickyMobileCta orderRef={orderRef} />

      <Suspense fallback={null}>
        {policyTab && (
          <PolicyModal
            activeTab={policyTab}
            onSelectTab={(tab) => setPolicyTab(tab)}
            onClose={() => setPolicyTab(null)}
          />
        )}
        {completedOrder && (
          <ThankYouModal
            order={completedOrder}
            onClose={() => setCompletedOrder(null)}
          />
        )}
      </Suspense>
    </div>
  );
}
