import { ORDER_PERKS } from '../data/stoneNilData';
import { HerbalIcon } from './Icons';
import OrderFormCard from './OrderFormCard';

export default function OrderSection({
  orderRef,
  selectedStoneType,
  onOpenPolicy,
  onOrderSuccess,
}) {
  return (
    <section
      id="order"
      ref={orderRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#8c3d06] via-[#c75a0a] to-[#ec761c] py-14 sm:py-20 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-amber-300/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            आज ही मँगाएँ{' '}
            <span className="text-amber-200">Stone Nil</span>
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-orange-50/90">
            10+ जड़ी-बूटियों का आयुर्वेदिक हर्बल फॉर्मूला, सीधे आपके घर।
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Perks & Money-Back Guarantee */}
          <div className="lg:col-span-6">
            <ul className="grid grid-cols-2 gap-3 sm:gap-3.5">
              {ORDER_PERKS.map((perk) => (
                <li
                  key={perk.text}
                  className="group relative flex flex-col items-center gap-2.5 overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-br from-white/20 via-[#ec761c]/15 to-white/5 p-3.5 text-center font-semibold text-amber-50 backdrop-blur-xl shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.45),inset_0_-6px_14px_rgba(236,118,28,0.2),0_12px_26px_-10px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/50 sm:flex-row sm:gap-3.5 sm:p-4 sm:text-left"
                >
                  {/* Top Liquid Gloss Sheen */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-1.5 top-1 h-1/2 rounded-t-xl bg-gradient-to-b from-white/25 to-transparent"
                  />
                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/80 bg-gradient-to-br from-white/85 via-[#fff7ed]/75 to-amber-100/65 text-[#431a03] backdrop-blur-md shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.9),0_6px_14px_rgba(0,0,0,0.28)] transition-transform duration-300 group-hover:scale-105">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0.5 top-0.5 h-1/2 rounded-t-lg bg-gradient-to-b from-white/75 to-transparent"
                    />
                    <HerbalIcon
                      name={perk.icon}
                      className="relative z-10 h-5 w-5 sm:h-6 sm:w-6"
                    />
                  </span>
                  <span className="relative z-10 text-[13.5px] sm:text-[15px] leading-snug drop-shadow-xs">
                    {perk.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-dashed border-amber-200/70 bg-amber-100/15 p-4 backdrop-blur-sm">
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full bg-amber-200 font-display font-extrabold leading-none text-[#9e4508] shadow-md">
                <span className="text-2xl">30</span>
                <span className="text-xs">दिन</span>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-amber-100">
                  30 दिन की मनी-बैक गारंटी
                </h3>
                <p className="mt-0.5 text-sm text-orange-50/90">
                  उत्पाद पसंद न आने पर आसान रिफंड।{' '}
                  <button
                    type="button"
                    onClick={() => onOpenPolicy('refund')}
                    className="underline decoration-amber-200/80 underline-offset-2 font-semibold text-amber-100 hover:text-white cursor-pointer"
                  >
                    नियम व शर्तें लागू
                  </button>
                  ।
                </p>
              </div>
            </div>
          </div>

          {/* Right: Inline Order Form (kept on page as well) */}
          <div className="lg:col-span-6">
            <OrderFormCard
              idPrefix="inline"
              selectedStoneType={selectedStoneType}
              onOpenPolicy={onOpenPolicy}
              onOrderSuccess={onOrderSuccess}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
