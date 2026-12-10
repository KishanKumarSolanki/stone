import { useState } from 'react';
import { TRUST_BADGES } from '../data/stoneNilData';
import { HerbalIcon, ProductMockupFallback } from './Icons';

const HERO_TICKS = [
  'गोखरू, पाषाणभेद, वरुण छाल, पुनर्नवा जैसी पारंपरिक जड़ी-बूटियाँ',
  'GMP प्रमाणित इकाई में निर्मित',
  'स्वतंत्र लैब में हेवी मेटल की जाँच',
];

const ORBIT_INGREDIENTS = [
  {
    name: 'गोखरू',
    image: '/images/Tribulus_terrestris_Russia_(fruit).webp',
    posClass: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2',
  },
  {
    name: 'पाषाणभेद',
    image: '/images/20210605_Hortus_botanicus_Leiden_-_Bergenia_ligulata.webp',
    posClass: 'top-1/2 right-0 translate-x-1/2 -translate-y-1/2',
  },
  {
    name: 'वरुण छाल',
    image: '/images/Obtuse-leaf_Crateva_(4022520308).webp',
    posClass: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
  },
  {
    name: 'पुनर्नवा',
    image: '/images/Boerhavia_diffusa_Punarnava.webp',
    posClass: 'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2',
  },
];

export default function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#592405] text-white pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-18"
    >
      {/* Full-bleed Herbal Background Image */}
      <img
        src="/images/hero-bg.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left opacity-85"
      />

      {/* Directional Orange & Warm Botanical Gradient Scrim for Crisp Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#381603]/85 via-[#9e4508]/65 to-[#ec761c]/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#381603]/85 via-transparent to-[#592405]/40"
      />
      {/* Warm Orange Spotlight Behind Product */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[8%] -translate-y-1/2 h-[440px] w-[440px] rounded-full bg-[#ec761c]/30 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Existing Copy Preserved Verbatim */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-[#fff7ed]/95 px-4 py-1.5 text-sm sm:text-[15px] font-bold text-[#7a3406] backdrop-blur-md shadow-lg">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2f7227] animate-pulse" />
              आयुर्वेदिक प्रोप्राइटरी मेडिसिन · 30 टैबलेट
            </span>

            <h1 className="mt-5 font-display text-[56px] font-extrabold tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] sm:text-7xl lg:text-[78px] leading-[1.06]">
              Stone Nil
              <span className="mt-3 block text-[25px] font-bold text-amber-200 sm:text-[27px] lg:text-[28px] leading-snug drop-shadow-sm">
                10+ आयुर्वेदिक जड़ी-बूटियों का भरोसेमंद फॉर्मूला
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-[19px] sm:text-[19px] lg:text-lg text-orange-50/95 leading-relaxed drop-shadow-sm lg:mx-0">
              किडनी और मूत्र-तंत्र के सामान्य स्वास्थ्य के लिए पारंपरिक
              जड़ी-बूटियों से बना हर्बल सप्लीमेंट।
            </p>

            <ul className="mx-auto mt-6 max-w-md space-y-3 text-left lg:mx-0 lg:max-w-none">
              {HERO_TICKS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base sm:text-[17px] text-orange-50"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-200 text-[#9e4508] shadow-sm">
                    <HerbalIcon name="check" className="h-3.5 w-3.5" />
                  </span>
                  <span className="drop-shadow-sm">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              <a
                href="#order"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2f7227] px-7 py-3.5 font-display text-lg font-bold text-white shadow-[0_14px_30px_-8px_rgba(20,55,16,0.85)] ring-1 ring-emerald-200/40 transition-all hover:-translate-y-0.5 hover:bg-[#255b1e] active:translate-y-0"
              >
                <span>50% छूट पर ऑर्डर करें</span>
                <HerbalIcon name="arrowRight" className="h-5 w-5" />
              </a>

              <a
                href="#herbs"
                className="inline-flex items-center justify-center rounded-full border border-amber-100/55 bg-black/20 px-6 py-3.5 font-display text-base sm:text-lg font-bold text-amber-50 backdrop-blur-md transition-all hover:bg-white/15"
              >
                जड़ी-बूटियाँ देखें
              </a>
            </div>
          </div>

          {/* Right Column: Dramatic Product Bottle Stage Over Background */}
          <div className="flex justify-center lg:col-span-6">
            <div className="relative flex w-full max-w-[350px] sm:max-w-[440px] lg:max-w-[490px] items-center justify-center py-8 sm:py-6">
              {/* Soft Ambient Aura Ring (Transparent blend over hero bg) */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.38)_0%,rgba(234,88,12,0.14)_52%,transparent_72%)] blur-md"
              />
              <div
                aria-hidden="true"
                className="absolute h-[260px] w-[260px] sm:h-[340px] sm:w-[340px] lg:h-[375px] lg:w-[375px] rounded-full border border-dashed border-amber-300/30"
              />

              {/* Outer Rotating Circle with 4 Orbiting Ingredients */}
              <div className="orbit-ring pointer-events-none absolute z-20 h-[300px] w-[300px] sm:h-[390px] sm:w-[390px] lg:h-[430px] lg:w-[430px] rounded-full border border-amber-200/35">
                {ORBIT_INGREDIENTS.map((item) => (
                  <div
                    key={item.name}
                    className={`absolute ${item.posClass}`}
                  >
                    <div className="orbit-item flex flex-col items-center">
                      <div className="h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-full border-2 border-amber-200 bg-orange-950/80 shadow-[0_8px_20px_rgba(0,0,0,0.5)] ring-2 ring-orange-500/40">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span className="-mt-1.5 rounded-full border border-amber-200/80 bg-[#fff7ed] px-2 py-0.5 text-[10px] sm:text-[11px] font-bold text-[#2f7227] shadow-md whitespace-nowrap">
                        {item.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottle Visual */}
              <div className="relative z-10 flex items-center justify-center">
                {!imgFailed ? (
                  <img
                    src="/images/product.webp"
                    width="440"
                    height="440"
                    alt="Stone Nil – 30 टैबलेट की बोतल"
                    fetchPriority="high"
                    onError={() => setImgFailed(true)}
                    className="w-[345px] sm:w-[390px] lg:w-[425px] scale-110 sm:scale-105 object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:scale-[1.13] sm:hover:scale-[1.08]"
                  />
                ) : (
                  <div className="transition-transform duration-500 hover:scale-[1.03]">
                    <ProductMockupFallback />
                  </div>
                )}
              </div>

              {/* 50% Discount Seal */}
              <div
                aria-label="50 प्रतिशत छूट"
                className="absolute top-1 left-0 sm:top-2 sm:left-1 z-30 flex h-20 w-20 sm:h-24 sm:w-24 -rotate-6 flex-col items-center justify-center rounded-full border-[3px] border-amber-100 bg-gradient-to-br from-[#f49546] to-[#ec761c] text-center font-display font-extrabold leading-none text-white shadow-2xl"
              >
                <span className="text-2xl sm:text-3xl">50%</span>
                <span className="mt-0.5 text-xs sm:text-sm font-bold text-amber-100">
                  छूट
                </span>
              </div>

              {/* Light Highlight Floating Pill */}
              <div className="absolute bottom-1 right-0 sm:bottom-2 sm:right-2 z-30 flex items-center gap-2 rounded-2xl border border-amber-200/80 bg-[#fff7ed]/95 px-3.5 py-2 text-xs sm:text-sm font-bold text-[#2f7227] shadow-xl backdrop-blur-md">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-[#ec761c]">
                  <HerbalIcon name="shield" className="h-3.5 w-3.5" />
                </span>
                <span>लैब टेस्टेड</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Strip (Liquidmorphism) */}
        <div className="mt-10 grid grid-cols-2 gap-3 border-t border-amber-100/15 pt-6 lg:grid-cols-4 lg:gap-4">
          {TRUST_BADGES.map((badge) => (
            <div
              key={badge.id}
              className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-white/35 bg-gradient-to-br from-white/20 via-[#ec761c]/15 to-white/5 px-4 py-3 text-sm sm:text-[15px] font-semibold text-amber-50 ring-1 ring-amber-200/20 backdrop-blur-xl shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.45),inset_0_-6px_14px_rgba(236,118,28,0.2),0_12px_28px_-10px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:from-white/25"
            >
              {/* Top Liquid Gloss Sheen */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-1.5 top-1 h-1/2 rounded-t-xl bg-gradient-to-b from-white/25 to-transparent"
              />
              <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/40 bg-gradient-to-br from-white/30 via-amber-200/20 to-[#ec761c]/25 text-amber-100 backdrop-blur-md shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),0_4px_12px_rgba(0,0,0,0.25)] transition-transform duration-300 group-hover:scale-105">
                <HerbalIcon name={badge.icon} className="h-5 w-5 drop-shadow-xs" />
              </span>
              <span className="relative z-10 drop-shadow-xs">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
