import { useState } from 'react';
import { LAB_RESULTS } from '../data/stoneNilData';
import { HerbalIcon } from './Icons';

/*
  IMPORTANT: The lab report says it must not be used in advertisement media without the
  lab's written consent. Get written permission from Delhi Analytical Research Laboratory
  before going live. Without it, delete or hide the lab-card block below.
*/

function QualityHeading({ className = '' }) {
  return (
    <div className={className}>
      <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-orange-700 ring-1 ring-orange-200">
        गुणवत्ता जाँच
      </span>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-orange-900">
        हर टैबलेट पर भरोसा
      </h2>
      <p className="mt-2.5 text-base sm:text-lg text-orange-950/75 leading-relaxed">
        Stone Nil के सैंपल की हेवी मेटल जाँच एक स्वतंत्र लैब में कराई गई है।
        परिणाम निर्धारित सीमा के भीतर पाए गए।
      </p>
    </div>
  );
}

export default function QualitySection() {
  const [reportError, setReportError] = useState(false);

  return (
    <section id="quality" className="bg-[#fffaf4] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Mobile Top Heading */}
          <QualityHeading className="text-center lg:hidden" />

          {/* Lab Report Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[400px] overflow-hidden rounded-2xl border border-orange-200/90 bg-white shadow-[0_20px_45px_-22px_rgba(154,52,18,0.35)]">
              <a
                href="/images/lab-report-preview.webp"
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                {!reportError ? (
                  <img
                    src="/images/lab-report-preview.webp"
                    width="640"
                    height="822"
                    loading="lazy"
                    decoding="async"
                    alt="Stone Nil की हेवी मेटल जाँच रिपोर्ट"
                    onError={() => setReportError(true)}
                    className="aspect-[640/822] w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col justify-between bg-gradient-to-b from-orange-50 via-white to-amber-50/70 p-6 text-left">
                    <div>
                      <div className="flex items-center justify-between border-b border-orange-200 pb-3">
                        <span className="rounded-md bg-orange-100 px-2.5 py-1 text-xs font-bold text-orange-800">
                          AYUSH · LAB REPORT
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-[#2f7227]">
                          <HerbalIcon name="flask" className="h-4 w-4" />
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-extrabold text-orange-950">
                        Delhi Analytical Research Laboratory
                      </h3>
                      <p className="mt-1 text-xs font-medium text-orange-900/70">
                        हेवी मेटल विश्लेषण रिपोर्ट · 24 अक्टूबर 2026
                      </p>
                    </div>

                    <div className="my-4 space-y-2 rounded-xl border border-orange-200/80 bg-white p-3.5 shadow-sm">
                      {LAB_RESULTS.map((row) => (
                        <div
                          key={row.element}
                          className="flex items-center justify-between text-xs border-b border-orange-100 last:border-0 pb-1.5 last:pb-0"
                        >
                          <span className="font-semibold text-orange-950">
                            {row.element}
                          </span>
                          <span className="font-bold text-[#2f7227]">
                            {row.result}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-[#2f7227] ring-1 ring-emerald-200/70">
                      <HerbalIcon name="shield" className="h-4 w-4 shrink-0" />
                      <span>सभी पैरामीटर निर्धारित सीमा के भीतर</span>
                    </div>
                  </div>
                )}

                <span className="block border-t border-orange-200/80 bg-orange-50/60 py-3 text-center font-display text-sm sm:text-base font-bold text-orange-800 transition-colors group-hover:bg-orange-100/80">
                  पूरी लैब रिपोर्ट देखें ↗
                </span>
              </a>
            </div>
          </div>

          {/* Quality Results Breakdown */}
          <div className="lg:col-span-7">
            <QualityHeading className="hidden lg:block" />

            <ul className="lg:mt-6 space-y-3">
              {LAB_RESULTS.map((item) => (
                <li
                  key={item.element}
                  className="flex items-center justify-between gap-4 rounded-xl border border-orange-200/80 bg-white px-4 py-3.5 text-sm sm:text-base shadow-sm"
                >
                  <span className="font-semibold text-orange-950">
                    {item.element}
                  </span>
                  <strong className="rounded-full bg-emerald-50 px-3 py-0.5 font-bold text-[#2f7227] ring-1 ring-emerald-200">
                    {item.result}
                  </strong>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-sm text-orange-950/65">
              रिपोर्ट: Delhi Analytical Research Laboratory, 24 अक्टूबर 2026
              (आयुष, हेवी मेटल)।
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
