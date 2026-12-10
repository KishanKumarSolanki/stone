export function HerbalIcon({ name, className = 'w-6 h-6' }) {
  switch (name) {
    case 'leaf':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z" />
          <path d="M2 21c0-3 1.9-5.4 5.2-6" />
        </svg>
      );
    case 'shield':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'flask':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3" />
          <path d="M7 15h10" />
        </svg>
      );
    case 'bottle':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="7" y="3" width="10" height="18" rx="3" />
          <path d="M7 9h10" />
        </svg>
      );
    case 'truck':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
        </svg>
      );
    case 'refund':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      );
    case 'gift':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7Zm0 0h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7Z" />
        </svg>
      );
    case 'chart':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M8 13h8M8 17h6" />
        </svg>
      );
    case 'cash':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M6 12h.01M18 12h.01" />
        </svg>
      );
    case 'arrowRight':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case 'check':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12.5l4.2 4.2L19 7" />
        </svg>
      );
    default:
      return null;
  }
}

export function ProductMockupFallback({ compact = false }) {
  if (compact) {
    return (
      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#f0832d] to-[#ec761c] flex flex-col items-center justify-center text-white shadow-sm border border-orange-300/60 shrink-0">
        <span className="text-[10px] font-bold tracking-wider uppercase text-amber-100">
          30 Tabs
        </span>
        <span className="text-xs font-extrabold leading-tight">Stone Nil</span>
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-56 sm:w-64 select-none">
      {/* Bottle Cap */}
      <div className="mx-auto w-28 h-8 rounded-t-xl bg-gradient-to-r from-[#255b1e] via-[#2f7227] to-[#255b1e] border-b-2 border-amber-300/50 shadow-md" />
      <div className="mx-auto w-32 h-3 bg-gradient-to-r from-[#1e4a18] via-[#2f7227] to-[#1e4a18] rounded-sm shadow" />
      {/* Bottle Body */}
      <div className="mx-auto w-48 sm:w-52 rounded-3xl bg-gradient-to-b from-amber-50 via-white to-orange-50 p-4 shadow-[0_24px_45px_-12px_rgba(67,20,7,0.55)] border-2 border-orange-200/80">
        <div className="rounded-2xl bg-gradient-to-br from-[#ec761c] via-[#f0832d] to-[#c75a0a] p-4 text-center text-white shadow-inner border border-amber-200/40">
          <div className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-amber-50 mb-2">
            100% आयुर्वेदिक
          </div>
          <h4 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-sm">
            Stone Nil
          </h4>
          <p className="text-xs text-amber-100 font-medium mt-0.5">
            आयुर्वेदिक हर्बल फॉर्मूला
          </p>
          <div className="my-3 h-px bg-gradient-to-r from-transparent via-amber-200/70 to-transparent" />
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-amber-50">
            <span className="rounded-md bg-[#2f7227] px-2.5 py-1 text-emerald-50 shadow-sm">
              30 टैबलेट
            </span>
            <span className="rounded-md bg-amber-100 px-2.5 py-1 text-orange-900 font-bold">
              GMP
            </span>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between px-1 text-[11px] font-semibold text-[#2f7227]">
          <span>स्वस्थ भारत हर्बल</span>
          <span className="text-orange-700">10+ जड़ी-बूटियाँ</span>
        </div>
      </div>
    </div>
  );
}
