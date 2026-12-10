import ProblemsSection from './ProblemsSection';
import WhySection from './WhySection';
import HerbsSection from './HerbsSection';
// import ResultsSection from './ResultsSection';
import StepsSection from './StepsSection';
import OrderSection from './OrderSection';
import FaqSection from './FaqSection';
import FinalCtaSection from './FinalCtaSection';

export default function BelowFoldSections({
  orderRef,
  selectedStoneType,
  onOpenOrderModal,
  onOpenPolicy,
  onOrderSuccess,
}) {
  return (
    <>
      <ProblemsSection onOpenOrderModal={onOpenOrderModal} />
      <WhySection />
      <HerbsSection />
      {/* <ResultsSection /> */}
      <StepsSection />
      <OrderSection
        orderRef={orderRef}
        selectedStoneType={selectedStoneType}
        onOpenPolicy={onOpenPolicy}
        onOrderSuccess={onOrderSuccess}
      />
      <FaqSection />
      <FinalCtaSection onOpenOrderModal={onOpenOrderModal} />
    </>
  );
}
