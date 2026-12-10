import { PROBLEMS } from '../data/stoneNilData';
import { HerbalIcon } from './Icons';

const SOLUTION_POINTS = [
  '100% आयुर्वेदिक जड़ी-बूटियों का संतुलित मिश्रण',
  'GMP प्रमाणित इकाई में निर्मित और हेवी मेटल टेस्टेड',
  'मुफ़्त डाइट चार्ट और पूरे भारत में कैश ऑन डिलीवरी',
];

export default function ProblemsSection({ onOpenOrderModal }) {
  return (
    <section
      id="problems"
      className="border-b border-orange-200/70 bg-[#fffaf4] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-[#9e4508] ring-1 ring-orange-200">
            लक्षण पहचानें
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-orange-900">
            क्या आप भी इन समस्याओं का सामना कर रहे हैं?
          </h2>
          <p className="mt-2 text-base sm:text-lg text-[#5c361c]">
            शरीर में दिखने वाले इन बदलावों को समझना जरूरी है। सही समय पर ध्यान
            दें और अपनी सेहत का ख्याल रखें।
          </p>
        </div>

        {/* Desktop: 6 Problem Cards Left | Arrow | Solution Right */}
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-3">
          {/* 6 Problem Cards (2 columns per row) */}
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-6 lg:max-w-none">
            {PROBLEMS.map((item) => (
              <article
                key={item.title}
                className="group overflow-hidden rounded-2xl border border-orange-200/80 bg-white p-2.5 sm:p-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-400/80 hover:shadow-md hover:shadow-orange-900/5"
              >
                <div className="overflow-hidden rounded-xl bg-[#fff7ed]">
                  <img
                    src={item.image}
                    width="480"
                    height="360"
                    loading="lazy"
                    decoding="async"
                    alt={item.alt}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-2 sm:mt-2.5 px-1 pb-0.5 font-display text-[14.5px] sm:text-base font-bold text-orange-950 leading-snug">
                  {item.title}
                </h3>
              </article>
            ))}
          </div>

          {/* Premium Flow Arrow Connector (Down on mobile, Right on desktop) */}
          <div className="my-3 flex flex-col items-center lg:col-span-1 lg:my-0 lg:flex-row lg:justify-center">
            <span
              aria-hidden="true"
              className="h-6 w-0.5 bg-gradient-to-b from-orange-200 to-[#ec761c] lg:h-0.5 lg:w-4 lg:bg-gradient-to-r"
            />
            <a
              href="#solution"
              aria-label="आयुर्वेदिक समाधान देखें"
              className="group relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f49546] via-[#ec761c] to-[#9e4508] text-white ring-4 ring-[#fff7ed] shadow-[0_12px_26px_-6px_rgba(236,118,28,0.6)] transition-transform duration-300 hover:scale-105 lg:-rotate-90"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[#ec761c]/35 blur-md transition-opacity group-hover:opacity-90"
              />
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="icon-float relative z-10 h-6 w-6"
              >
                <path d="m7 6 5 5 5-5" />
                <path d="m7 13 5 5 5-5" />
              </svg>
            </a>
            <span
              aria-hidden="true"
              className="h-6 w-0.5 bg-gradient-to-b from-[#ec761c] to-[#2f7227]/60 lg:h-0.5 lg:w-4 lg:bg-gradient-to-r"
            />
          </div>

          {/* Ayurvedic Solution Block */}
          <div
            id="solution"
            className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-orange-200/90 bg-gradient-to-br from-[#fff7ed] via-white to-[#ffeedb]/70 p-5 sm:p-7 shadow-[0_18px_45px_-24px_rgba(236,118,28,0.45)] lg:col-span-5 lg:max-w-none"
          >
            <div className="grid items-center gap-5 md:grid-cols-12 md:gap-7 lg:grid-cols-1 lg:gap-5">
              <div className="md:col-span-5 lg:col-span-1">
                <div className="overflow-hidden rounded-2xl border border-orange-200/80 bg-white p-2 shadow-sm">
                  <img
                    src="/images/solution-ayurveda.webp"
                    width="560"
                    height="420"
                    loading="lazy"
                    decoding="async"
                    alt="Stone Nil आयुर्वेदिक किडनी और मूत्र-तंत्र सपोर्ट समाधान"
                    className="aspect-[4/3] w-full rounded-xl object-contain"
                  />
                </div>
              </div>

              <div className="md:col-span-7 text-center md:text-left lg:col-span-1">
                <span className="inline-block rounded-full bg-[#2f7227]/10 px-3.5 py-1 text-xs sm:text-sm font-bold text-[#2f7227] ring-1 ring-[#2f7227]/25">
                  इसका आयुर्वेदिक समाधान
                </span>
                <h3 className="mt-2.5 font-display text-2xl sm:text-[26px] font-extrabold text-orange-900 leading-tight">
                  Stone Nil – किडनी और मूत्र-तंत्र के लिए प्राकृतिक सहारा
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] text-[#5c361c] leading-relaxed">
                  गोखरू, पाषाणभेद, वरुण छाल और पुनर्नवा जैसी 10+ पारंपरिक
                  जड़ी-बूटियों से तैयार आयुर्वेदिक फॉर्मूला।
                </p>

                <ul className="mx-auto mt-4 max-w-md space-y-2 text-left md:mx-0 md:max-w-none">
                  {SOLUTION_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] font-medium text-orange-950"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2f7227] text-white">
                        <HerbalIcon name="check" className="h-3 w-3" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                  <button
                    type="button"
                    onClick={onOpenOrderModal}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2f7227] px-6 py-3 font-display text-base sm:text-lg font-bold text-white shadow-md shadow-emerald-950/20 transition-all hover:-translate-y-0.5 hover:bg-[#255b1e]"
                  >
                    <span>50% छूट पर ऑर्डर करें</span>
                    <HerbalIcon name="arrowRight" className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-3 text-xs text-[#5c361c]">
                  नोट: तेज दर्द, बुखार या पेशाब में खून आने जैसे गंभीर लक्षणों
                  पर तुरंत डॉक्टर से सलाह अवश्य लें।
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
