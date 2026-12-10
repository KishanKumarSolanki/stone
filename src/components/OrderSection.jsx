import { useState } from 'react';
import { ORDER_ENDPOINT, ORDER_PERKS, STONE_TYPES } from '../data/stoneNilData';
import { HerbalIcon, ProductMockupFallback } from './Icons';

export default function OrderSection({
  orderRef,
  selectedStoneType,
  onSelectStoneType,
  onOpenPolicy,
  onOrderSuccess,
}) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [packImgError, setPackImgError] = useState(false);

  const handleMobileChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobile(digitsOnly);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;

    setErrorMsg('');
    const trimmedName = name.trim();
    const trimmedMob = mobile.trim();
    const trimmedAddr = address.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('कृपया अपना नाम लिखें।');
      document.getElementById('name')?.focus();
      return;
    }
    if (!/^[6-9]\d{9}$/.test(trimmedMob)) {
      setErrorMsg('कृपया 10 अंकों का सही मोबाइल नंबर लिखें।');
      document.getElementById('mobile')?.focus();
      return;
    }
    if (trimmedAddr.length < 10) {
      setErrorMsg('कृपया पिन कोड के साथ पूरा पता लिखें।');
      document.getElementById('address')?.focus();
      return;
    }

    const selectedStoneObj = STONE_TYPES.find((t) => t.id === selectedStoneType);

    setBusy(true);
    const payload = {
      name: trimmedName,
      mobile: trimmedMob,
      address: trimmedAddr,
      stoneType: selectedStoneObj ? selectedStoneObj.label : '',
      product: 'Stone Nil',
      source: window.location.href,
      createdAt: new Date().toISOString(),
    };

    try {
      await fetch(ORDER_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify(payload),
      });

      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Lead');
      }

      setBusy(false);
      setName('');
      setMobile('');
      setAddress('');
      onOrderSuccess(payload);
    } catch {
      setBusy(false);
      setErrorMsg('आपकी जानकारी सेव नहीं हो सकी। कृपया फिर से कोशिश करें।');
    }
  };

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
                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/50 bg-gradient-to-br from-white/35 via-amber-200/25 to-[#ec761c]/30 text-amber-100 backdrop-blur-md shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.7),0_6px_14px_rgba(0,0,0,0.25)] transition-transform duration-300 group-hover:scale-105">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0.5 top-0.5 h-1/2 rounded-t-lg bg-gradient-to-b from-white/60 to-transparent"
                    />
                    <HerbalIcon
                      name={perk.icon}
                      className="relative z-10 h-5 w-5 sm:h-6 sm:w-6 drop-shadow-xs"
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

          {/* Right: Order Form */}
          <div className="lg:col-span-6">
            <form
              id="orderForm"
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-white p-6 sm:p-7 text-[#231810] shadow-[0_28px_60px_-20px_rgba(67,20,7,0.65)] ring-1 ring-orange-200"
            >
              <h3 className="text-center font-display text-2xl sm:text-[26px] font-extrabold text-orange-900">
                अपना ऑर्डर बुक करें
              </h3>
              <p className="mt-1 text-center text-sm sm:text-[15px] text-[#5c361c]">
                फॉर्म भरें, हम कॉल करके पुष्टि करेंगे
              </p>

              <div className="mt-4 mb-5 flex items-center gap-3.5 rounded-2xl border border-orange-200/80 bg-[#fff7ed] p-3">
                {!packImgError ? (
                  <img
                    src="/images/product.webp"
                    width="64"
                    height="64"
                    alt=""
                    loading="lazy"
                    onError={() => setPackImgError(true)}
                    className="h-16 w-16 shrink-0 rounded-xl object-contain"
                  />
                ) : (
                  <ProductMockupFallback compact />
                )}
                <div>
                  <strong className="block font-display text-lg font-extrabold text-orange-900">
                    Stone Nil – 30 टैबलेट
                  </strong>
                  <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-xs sm:text-sm font-semibold text-[#9e4508]">
                    50% छूट · मुफ़्त डाइट चार्ट
                  </span>
                </div>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1 block text-[15px] font-semibold text-orange-950"
                  >
                    आपका नाम *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="अपना पूरा नाम लिखें"
                    className="w-full rounded-xl border-[1.5px] border-orange-200 bg-[#fffdfa] px-3.5 py-3 text-base text-[#231810] transition focus:border-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mobile"
                    className="mb-1 block text-[15px] font-semibold text-orange-950"
                  >
                    मोबाइल नंबर *
                  </label>
                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                    maxLength={10}
                    value={mobile}
                    onChange={handleMobileChange}
                    placeholder="10 अंकों का नंबर"
                    className="w-full rounded-xl border-[1.5px] border-orange-200 bg-[#fffdfa] px-3.5 py-3 text-base text-[#231810] transition focus:border-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="stoneType"
                    className="mb-1 block text-[15px] font-semibold text-orange-950"
                  >
                    किस प्रकार की पथरी की जानकारी चाहिए?
                  </label>
                  <select
                    id="stoneType"
                    name="stoneType"
                    value={selectedStoneType}
                    onChange={(e) => onSelectStoneType(e.target.value)}
                    className="w-full rounded-xl border-[1.5px] border-orange-200 bg-[#fffdfa] px-3.5 py-3 text-base text-[#231810] transition focus:border-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/15"
                  >
                    {STONE_TYPES.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.number}. {item.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="address"
                    className="mb-1 block text-[15px] font-semibold text-orange-950"
                  >
                    पूरा पता (पिन कोड के साथ) *
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    autoComplete="street-address"
                    required
                    maxLength={400}
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="मकान नं., गली/मोहल्ला, शहर, राज्य और पिन कोड"
                    className="w-full resize-y rounded-xl border-[1.5px] border-orange-200 bg-[#fffdfa] px-3.5 py-3 text-base text-[#231810] transition focus:border-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/15"
                  />
                </div>
              </div>

              <button
                type="submit"
                id="submitBtn"
                disabled={busy}
                className="mt-5 w-full cursor-pointer rounded-full bg-[#2f7227] py-4 font-display text-xl font-bold text-white shadow-lg shadow-emerald-950/25 transition-all hover:bg-[#255b1e] active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {busy ? 'भेजा जा रहा है…' : 'अभी ऑर्डर करें'}
              </button>

              <p
                id="formMsg"
                role="alert"
                className="mt-2.5 min-h-[22px] text-center text-sm font-medium text-red-700"
              >
                {errorMsg}
              </p>

              <p className="mt-1 text-center text-xs sm:text-[13.5px] text-[#5c361c]">
                ऑर्डर करके आप हमारी{' '}
                <button
                  type="button"
                  onClick={() => onOpenPolicy('privacy')}
                  className="font-semibold text-orange-800 underline underline-offset-2 hover:text-orange-600 cursor-pointer"
                >
                  गोपनीयता नीति
                </button>{' '}
                से सहमत होते हैं।
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
