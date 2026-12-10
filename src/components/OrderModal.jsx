import { useEffect } from 'react';
import OrderFormCard from './OrderFormCard';

export default function OrderModal({
  selectedStoneType,
  onClose,
  onOpenPolicy,
  onOrderSuccess,
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="अपना ऑर्डर बुक करें"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/65 p-4 py-6 backdrop-blur-xs sm:items-center"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="पॉपअप बंद करें"
          className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-orange-100 text-base font-bold text-[#9e4508] transition-colors hover:bg-orange-200"
        >
          ✕
        </button>

        <OrderFormCard
          idPrefix="modal"
          selectedStoneType={selectedStoneType}
          onOpenPolicy={onOpenPolicy}
          onOrderSuccess={onOrderSuccess}
        />
      </div>
    </div>
  );
}
