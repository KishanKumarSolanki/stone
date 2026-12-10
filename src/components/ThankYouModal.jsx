import { HerbalIcon } from './Icons';

export default function ThankYouModal({ order, onClose }) {
  if (!order) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ऑर्डर कन्फर्मेशन"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-orange-200 bg-white p-7 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-[#2f7227] ring-4 ring-emerald-50">
          <HerbalIcon name="check" className="h-8 w-8" />
        </div>

        <h3 className="mt-4 font-display text-2xl font-extrabold text-orange-900">
          धन्यवाद, {order.name}!
        </h3>
        <p className="mt-2 text-base text-orange-950/75">
          आपका <strong>Stone Nil</strong> का ऑर्डर अनुरोध प्राप्त हो गया है।
          हमारी टीम जल्द ही आपके नंबर{' '}
          <strong className="text-orange-900">{order.mobile}</strong> पर कॉल
          करके पुष्टि करेगी।
        </p>

        <div className="mt-5 rounded-2xl border border-orange-200 bg-[#fff7ed] p-3.5 text-left text-sm text-orange-950/80">
          <p>
            <strong>उत्पाद:</strong> Stone Nil – 30 टैबलेट (50% छूट + मुफ़्त
            डाइट चार्ट)
          </p>
          <p className="mt-1">
            <strong>पता:</strong> {order.address}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full cursor-pointer rounded-full bg-[#2f7227] py-3 font-display text-lg font-bold text-white hover:bg-[#255b1e]"
        >
          पेज पर वापस जाएँ
        </button>
      </div>
    </div>
  );
}
