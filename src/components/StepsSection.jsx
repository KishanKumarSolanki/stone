import { ORDER_STEPS } from '../data/stoneNilData';

export default function StepsSection() {
  return (
    <section className="border-y border-orange-200/70 bg-gradient-to-b from-[#fff5ea] to-[#fff9f0] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-orange-700 ring-1 ring-orange-200">
            ऑर्डर कैसे करें
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-orange-900">
            सिर्फ़ 3 आसान स्टेप
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {ORDER_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-orange-200/90 bg-white p-6 pl-20 shadow-sm transition-all hover:border-orange-400/80 hover:shadow-md"
            >
              <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#f49546] to-[#ec761c] font-display text-xl font-extrabold text-white shadow-md shadow-orange-900/20">
                {item.step}
              </span>
              <h3 className="font-display text-xl font-bold text-orange-900">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-relaxed text-orange-950/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
