import { Suspense, lazy, useRef, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import WhySection from './components/WhySection';
import HerbsSection from './components/HerbsSection';
// import QualitySection from './components/QualitySection';
import TestimonialsSection from './components/TestimonialsSection';
import ProblemsSection from './components/ProblemsSection';
import StoneTypesSection from './components/StoneTypesSection';
import ResultsSection from './components/ResultsSection';
import StepsSection from './components/StepsSection';
import OrderSection from './components/OrderSection';
import FaqSection from './components/FaqSection';
import FinalCtaSection from './components/FinalCtaSection';
// import Footer from './components/Footer';
import StickyMobileCta from './components/StickyMobileCta';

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
        <ProblemsSection />
        {/* <StoneTypesSection
          selectedType={selectedStoneType}
          onSelectType={(id) => setSelectedStoneType(id)}
        /> */}
        <WhySection />
        <HerbsSection />
        {/* <QualitySection /> */}
        <ResultsSection />
        <StepsSection />
        <OrderSection
          orderRef={orderRef}
          selectedStoneType={selectedStoneType}
          onSelectStoneType={(id) => setSelectedStoneType(id)}
          onOpenPolicy={(tab) => setPolicyTab(tab)}
          onOrderSuccess={(order) => setCompletedOrder(order)}
        />
        <FaqSection />
        <FinalCtaSection />
      </main>

      {/* <Footer onOpenPolicy={(tab) => setPolicyTab(tab)} /> */}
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
