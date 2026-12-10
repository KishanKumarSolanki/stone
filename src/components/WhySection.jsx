import { WHY_CARDS } from '../data/stoneNilData';
import { HerbalIcon } from './Icons';

export default function WhySection() {
  return (
    <section id="why" className="bg-[#fffaf4] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-orange-700 ring-1 ring-orange-200">
            विशेषताएँ
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-orange-900">
            क्यों चुनें Stone Nil?
          </h2>
          <p className="mt-2 text-base sm:text-lg text-orange-950/70">
            आयुर्वेद की परंपरा, आधुनिक गुणवत्ता जाँच के साथ।
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-3 lg:gap-6">
          {WHY_CARDS.map((card, idx) => (
            <article
              key={card.title}
              className="group rounded-2xl border border-orange-200/80 bg-white p-4 sm:p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-400/80 hover:shadow-md hover:shadow-orange-900/5"
            >
              {/* Centered Liquid Glass Icon Container */}
              <div
                style={{ animationDelay: `${idx * 0.25}s` }}
                className="icon-float relative mx-auto mb-3.5 sm:mb-4 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center"
              >
                {/* Ambient warm orange refraction glow */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-400/40 via-amber-300/35 to-orange-600/40 blur-md transition-transform duration-300 group-hover:scale-110"
                />
                {/* Frosted Liquid Glass Lens */}
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-white/90 bg-gradient-to-br from-white/85 via-orange-50/60 to-amber-100/55 text-[#ec761c] ring-1 ring-orange-300/60 backdrop-blur-md shadow-[inset_0_2px_4px_rgba(255,255,255,0.95),inset_0_-5px_12px_rgba(236,118,28,0.18),0_10px_22px_-8px_rgba(236,118,28,0.38)] transition-all duration-300 group-hover:scale-105 group-hover:text-[#c75a0a]">
                  {/* Top Specular Gloss Highlight */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-1 top-1 h-1/2 rounded-t-xl bg-gradient-to-b from-white/90 to-transparent"
                  />
                  <HerbalIcon
                    name={card.icon}
                    className="relative z-10 h-6 w-6 sm:h-7 sm:w-7 drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]"
                  />
                </div>
              </div>

              <h3 className="font-display text-[17px] sm:text-xl font-bold text-orange-900 leading-snug">
                {card.title}
              </h3>
              <p className="mt-1 sm:mt-1.5 text-[13.5px] sm:text-[15.5px] leading-relaxed text-orange-950/70">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
