import { RIBBON_HIGHLIGHTS } from '../data/stoneNilData';
import { HerbalIcon } from './Icons';

export default function FinalCtaSection({ onOpenOrderModal }) {
  return (
    <section
      aria-label="अंतिम ऑर्डर ऑफर"
      className="relative overflow-hidden bg-gradient-to-r from-[#9e4508] via-[#c75a0a] to-[#ec761c] pt-10 pb-28 md:py-12 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-0 h-56 w-56 rounded-full bg-amber-300/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 text-center">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
          Stone Nil – आज ही अपना पैक बुक करें
        </h2>

        <div className="mx-auto mt-5 grid max-w-md grid-cols-2 gap-2.5 sm:gap-3 md:flex md:max-w-none md:flex-wrap md:justify-center">
          {RIBBON_HIGHLIGHTS.map((item) => (
            <span
              key={`${item.text}-${item.bold}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-200/90 bg-[#fff7ed] px-2.5 py-2 text-center text-[12.5px] leading-snug font-semibold text-orange-950 shadow-sm sm:text-sm md:rounded-full md:px-4 md:py-1.5 md:text-[15px]"
            >
              <span aria-hidden="true" className="shrink-0">
                {item.icon}
              </span>
              <span>
                {item.text && <span>{item.text} </span>}
                {item.bold && (
                  <strong className="font-extrabold text-[#9e4508]">
                    {item.bold}
                  </strong>
                )}
              </span>
            </span>
          ))}
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={onOpenOrderModal}
            className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#2f7227] px-8 py-3.5 font-display text-lg font-bold text-white shadow-[0_14px_28px_-8px_rgba(20,55,16,0.75)] ring-1 ring-emerald-200/40 transition-all hover:-translate-y-0.5 hover:bg-[#255b1e] active:translate-y-0"
          >
            <span>अभी ऑर्डर करें</span>
            <HerbalIcon name="arrowRight" className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
