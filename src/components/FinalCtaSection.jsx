import { RIBBON_HIGHLIGHTS } from '../data/stoneNilData';
import { HerbalIcon } from './Icons';

export default function FinalCtaSection() {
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

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {RIBBON_HIGHLIGHTS.map((item) => (
            <span
              key={`${item.text}-${item.bold}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/90 bg-[#fff7ed] px-3.5 py-1.5 text-sm sm:text-[15px] font-semibold text-orange-950 shadow-sm"
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.text && <span>{item.text}</span>}
              {item.bold && (
                <strong className="font-extrabold text-[#9e4508]">
                  {item.bold}
                </strong>
              )}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <a
            href="#order"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2f7227] px-8 py-3.5 font-display text-lg font-bold text-white shadow-[0_14px_28px_-8px_rgba(20,55,16,0.75)] ring-1 ring-emerald-200/40 transition-all hover:-translate-y-0.5 hover:bg-[#255b1e] active:translate-y-0"
          >
            <span>अभी ऑर्डर करें</span>
            <HerbalIcon name="arrowRight" className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
