import { useRef, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import WhySection from './components/WhySection';
import HerbsSection from './components/HerbsSection';
import QualitySection from './components/QualitySection';
import TestimonialsSection from './components/TestimonialsSection';
import ResultsSection from './components/ResultsSection';
import StepsSection from './components/StepsSection';
import OrderSection from './components/OrderSection';
import FaqSection from './components/FaqSection';
import FinalCtaSection from './components/FinalCtaSection';
// import Footer from './components/Footer';
import StickyMobileCta from './components/StickyMobileCta';
import PolicyModal from './components/PolicyModal';
import ThankYouModal from './components/ThankYouModal';

export default function App() {
  const orderRef = useRef(null);
  const [policyTab, setPolicyTab] = useState(null);
  const [completedOrder, setCompletedOrder] = useState(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <TestimonialsSection />
        <WhySection />
        <HerbsSection />
        <QualitySection />
        <ResultsSection />
        <StepsSection />
        <OrderSection
          orderRef={orderRef}
          onOpenPolicy={(tab) => setPolicyTab(tab)}
          onOrderSuccess={(order) => setCompletedOrder(order)}
        />
        <FaqSection />
        <FinalCtaSection />
      </main>

      {/* <Footer onOpenPolicy={(tab) => setPolicyTab(tab)} /> */}
      <StickyMobileCta orderRef={orderRef} />

      <PolicyModal
        activeTab={policyTab}
        onSelectTab={(tab) => setPolicyTab(tab)}
        onClose={() => setPolicyTab(null)}
      />
      <ThankYouModal
        order={completedOrder}
        onClose={() => setCompletedOrder(null)}
      />
    </div>
  );
}
