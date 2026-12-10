import { RIBBON_HIGHLIGHTS } from '../data/stoneNilData';

export default function OfferRibbon() {
  return (
    <div className="border-y border-amber-300/70 bg-gradient-to-r from-[#fff7ed] via-[#ffedd5] to-[#fff7ed] text-orange-950">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-3 text-center text-sm sm:text-base font-semibold">
        {RIBBON_HIGHLIGHTS.map((item) => (
          <span
            key={`${item.text}-${item.bold}`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.text && <span>{item.text}</span>}
            {item.bold && (
              <strong className="font-extrabold text-orange-700">
                {item.bold}
              </strong>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
