import { Suspense, lazy, useRef, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TestimonialsSection from './components/TestimonialsSection';
import StickyMobileCta from './components/StickyMobileCta';

const BelowFoldSections = lazy(() => import('./components/BelowFoldSections'));
const OrderModal = lazy(() => import('./components/OrderModal'));
const PolicyModal = lazy(() => import('./components/PolicyModal'));
const ThankYouModal = lazy(() => import('./components/ThankYouModal'));

export default function App() {
  const orderRef = useRef(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [policyTab, setPolicyTab] = useState(null);
  const [completedOrder, setCompletedOrder] = useState(null);

  const openOrderModal = () => setOrderModalOpen(true);
  const handleOrderSuccess = (order) => {
    setOrderModalOpen(false);
    setCompletedOrder(order);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onOpenOrderModal={openOrderModal} />

      <main className="flex-1">
        <HeroSection onOpenOrderModal={openOrderModal} />
        <TestimonialsSection />
        <Suspense fallback={null}>
          <BelowFoldSections
            orderRef={orderRef}
            onOpenOrderModal={openOrderModal}
            onOpenPolicy={(tab) => setPolicyTab(tab)}
            onOrderSuccess={handleOrderSuccess}
          />
        </Suspense>
      </main>

      <StickyMobileCta
        orderRef={orderRef}
        onOpenOrderModal={openOrderModal}
      />

      <Suspense fallback={null}>
        {orderModalOpen && (
          <OrderModal
            onClose={() => setOrderModalOpen(false)}
            onOpenPolicy={(tab) => setPolicyTab(tab)}
            onOrderSuccess={handleOrderSuccess}
          />
        )}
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
