import { useState } from 'react';
import { HERBS } from '../data/stoneNilData';
import { HerbalIcon } from './Icons';

function HerbCard({ herb }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={herb.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-2xl border border-orange-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-md"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-emerald-50">
        {!imgError ? (
          <img
            src={herb.image}
            width="480"
            height="360"
            loading="lazy"
            decoding="async"
            alt={herb.alt}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-3 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-orange-600 ring-1 ring-orange-200">
              <HerbalIcon name="leaf" className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold text-[#2f7227]">
              {herb.name}
            </span>
          </div>
        )}
      </div>

      <div className="p-3 sm:p-3.5">
        <h3 className="font-display text-lg font-bold text-orange-900 group-hover:text-orange-600 transition-colors">
          {herb.name}
        </h3>
        <p className="text-xs sm:text-[13.5px] italic text-orange-950/65">
          {herb.latin}
        </p>
      </div>
    </a>
  );
}

export default function HerbsSection() {
  return (
    <section
      id="herbs"
      className="border-y border-orange-200/70 bg-gradient-to-b from-[#fff5ea] to-[#fff9f0] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-orange-700 ring-1 ring-orange-200">
            सामग्री
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-orange-900">
            10+ पारंपरिक जड़ी-बूटियाँ, एक संतुलित फॉर्मूला
          </h2>
          <p className="mt-2 text-base sm:text-lg text-orange-950/70">
            Stone Nil में ये जड़ी-बूटियाँ शामिल हैं। पूरी सूची और मात्रा उत्पाद
            के लेबल पर दी गई है।
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {HERBS.map((herb) => (
            <HerbCard key={herb.name} herb={herb} />
          ))}
        </div>

        {/* <p className="mt-5 text-center text-xs sm:text-sm text-orange-950/60">
          तस्वीरें: Wikimedia Commons · स्रोत देखने के लिए तस्वीर पर टैप करें
        </p> */}
      </div>
    </section>
  );
}
