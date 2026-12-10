import { useEffect, useState } from 'react';

export default function StickyMobileCta({ orderRef, onOpenOrderModal }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = orderRef?.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        setHidden(entries[0].isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [orderRef]);

  if (hidden) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-orange-200 bg-[#fffaf4]/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(124,45,18,0.28)] backdrop-blur-md md:hidden">
      <div className="flex-1 leading-tight">
        <strong className="block font-display text-base font-extrabold text-orange-900">
          Stone Nil – 50% छूट
        </strong>
        <span className="text-xs font-medium text-[#5c361c]">
          कैश ऑन डिलीवरी · मुफ़्त डाइट चार्ट
        </span>
      </div>
      <button
        type="button"
        onClick={onOpenOrderModal}
        className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#2f7227] px-5 py-2.5 font-display text-base font-bold text-white shadow-md hover:bg-[#255b1e]"
      >
        ऑर्डर करें
      </button>
    </div>
  );
}
