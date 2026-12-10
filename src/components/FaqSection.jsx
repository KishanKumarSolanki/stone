import { useState } from 'react';
import { FAQS } from '../data/stoneNilData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq" className="bg-[#fffaf4] py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-[#9e4508] ring-1 ring-orange-200">
            FAQ
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-orange-900">
            अक्सर पूछे जाने वाले सवाल
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-orange-300 bg-[#fff7ed]/60 shadow-sm'
                    : 'border-orange-200/80 bg-white hover:border-orange-300/80'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-sans text-base sm:text-[17px] font-semibold text-orange-950"
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                      isOpen
                        ? 'bg-[#2f7227] text-white'
                        : 'bg-orange-100 text-[#9e4508] ring-1 ring-orange-200/80'
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      {!isOpen && <path d="M12 5v14" />}
                    </svg>
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-[15.5px] leading-relaxed text-[#5c361c]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
