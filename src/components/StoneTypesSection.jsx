import { STONE_TYPES } from '../data/stoneNilData';
import { HerbalIcon } from './Icons';

export default function StoneTypesSection({ selectedType, onSelectType }) {
  const activeItem =
    STONE_TYPES.find((item) => item.id === selectedType) || STONE_TYPES[0];

  return (
    <section
      id="stone-types"
      className="border-b border-orange-200/70 bg-gradient-to-b from-[#fff5ea] to-[#fffaf4] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-[#9e4508] ring-1 ring-orange-200">
            पथरी के प्रकार
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-orange-900">
            आपको किस प्रकार की पथरी के बारे में जानकारी चाहिए?
          </h2>
          <p className="mt-2 text-base sm:text-lg text-[#5c361c]">
            नीचे दिए गए विकल्प चुनें और सही जानकारी प्राप्त करें।
          </p>
        </div>

        {/* 4 Stone Type Options (2 columns on mobile & desktop) */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {STONE_TYPES.map((item) => {
            const isSelected = activeItem.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectType(item.id)}
                className={`group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 sm:p-5 text-left transition-all duration-200 ${
                  isSelected
                    ? 'border-[#2f7227] bg-[#fff7ed] ring-2 ring-[#2f7227]/25 shadow-md'
                    : 'border-orange-200/90 bg-white hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-lg font-extrabold transition-colors ${
                      isSelected
                        ? 'bg-[#2f7227] text-white'
                        : 'bg-orange-100 text-[#9e4508] group-hover:bg-[#ec761c] group-hover:text-white'
                    }`}
                  >
                    {item.number}
                  </span>
                  <span className="font-display text-base sm:text-lg font-bold text-orange-950 leading-snug">
                    {item.number}. {item.label}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isSelected
                      ? 'border-[#2f7227] bg-[#2f7227] text-white'
                      : 'border-orange-300 bg-orange-50 text-transparent'
                  }`}
                >
                  <HerbalIcon name="check" className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Stone Type Info Card */}
        <div className="mt-6 rounded-3xl border border-orange-200/90 bg-white p-5 sm:p-7 shadow-sm">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#2f7227]/10 px-3 py-0.5 text-xs sm:text-sm font-bold text-[#2f7227]">
                चयनित प्रकार: {activeItem.label}
              </span>
              <p className="mt-2.5 text-base sm:text-[17px] leading-relaxed text-[#5c361c]">
                {activeItem.info}
              </p>
            </div>

            <a
              href="#order"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#2f7227] px-6 py-3 font-display text-base font-bold text-white shadow-md shadow-emerald-950/20 transition-all hover:-translate-y-0.5 hover:bg-[#255b1e]"
            >
              <span>कॉल पर जानकारी लें</span>
              <HerbalIcon name="arrowRight" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
