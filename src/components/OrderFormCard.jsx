import { useState } from 'react';
import { ORDER_ENDPOINT, STONE_SIZES } from '../data/stoneNilData';
import { ProductMockupFallback } from './Icons';

const THANK_YOU_URL = '/thankyou';

/**
 * Shared order booking form used both inline in OrderSection and inside OrderModal.
 */
export default function OrderFormCard({
  idPrefix = 'inline',
  selectedStoneType,
  onOpenPolicy,
}) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [stoneSize, setStoneSize] = useState('');
  const [city, setCity] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [packImgError, setPackImgError] = useState(false);

  const nameId = `${idPrefix}-name`;
  const mobileId = `${idPrefix}-mobile`;
  const stoneSizeId = `${idPrefix}-stoneSize`;
  const cityId = `${idPrefix}-city`;

  const handleMobileChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobile(digitsOnly);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;

    setErrorMsg('');
    setSuccessMsg('');
    const trimmedName = name.trim();
    const trimmedMob = mobile.trim();
    const trimmedCity = city.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('कृपया अपना नाम लिखें।');
      document.getElementById(nameId)?.focus();
      return;
    }
    if (!/^[6-9]\d{9}$/.test(trimmedMob)) {
      setErrorMsg('कृपया 10 अंकों का सही मोबाइल नंबर लिखें।');
      document.getElementById(mobileId)?.focus();
      return;
    }
    if (trimmedCity.length < 2) {
      setErrorMsg('कृपया अपने शहर का नाम लिखें।');
      document.getElementById(cityId)?.focus();
      return;
    }

    setBusy(true);
    const payload = {
      name: trimmedName,
      mobile: trimmedMob,
      city: trimmedCity,
      address: trimmedCity,
      stoneType: selectedStoneType || '',
      stoneSize: stoneSize || 'नहीं चुना गया',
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

      if (THANK_YOU_URL) {
        const params = new URLSearchParams({
          name: payload.name,
          mobile: payload.mobile,
          city: payload.city,
          stoneType: payload.stoneType,
          stoneSize: payload.stoneSize,
        });
        window.setTimeout(() => {
          window.location.assign(`${THANK_YOU_URL}?${params.toString()}`);
        }, 120);
        return;
      }
      setBusy(false);
      setName('');
      setMobile('');
      setStoneSize('');
      setCity('');
      setSuccessMsg('धन्यवाद! आपका ऑर्डर अनुरोध प्राप्त हो गया है। हमारी टीम जल्द ही कॉल करेगी।');
    } catch {
      setBusy(false);
      setErrorMsg('आपकी जानकारी सेव नहीं हो सकी। कृपया फिर से कोशिश करें।');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-white p-5 sm:p-7 text-[#231810] shadow-[0_28px_60px_-20px_rgba(67,20,7,0.65)] ring-1 ring-orange-200"
    >
      <h3 className="text-center font-display text-2xl sm:text-[26px] font-extrabold text-orange-900">
        अपना ऑर्डर बुक करें
      </h3>
      <p className="mt-1 text-center text-sm sm:text-[15px] text-[#5c361c]">
        फॉर्म भरें, हम कॉल करके पुष्टि करेंगे
      </p>

      <div className="mt-4 mb-4 flex items-center gap-3.5 rounded-2xl border border-orange-200/80 bg-[#fff7ed] p-3">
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

      {selectedStoneType && (
        <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-[#2f7227]/25 bg-[#f0fdf4] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#2f7227]">
          <span>
            चयनित पथरी प्रकार: <strong>{selectedStoneType}</strong>
          </span>
          <input type="hidden" name="stoneType" value={selectedStoneType} />
        </div>
      )}

      <div className="space-y-3.5">
        <div>
          <label
            htmlFor={nameId}
            className="mb-1 block text-[15px] font-semibold text-orange-950"
          >
            आपका नाम *
          </label>
          <input
            id={nameId}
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
            htmlFor={mobileId}
            className="mb-1 block text-[15px] font-semibold text-orange-950"
          >
            मोबाइल नंबर *
          </label>
          <input
            id={mobileId}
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
            htmlFor={stoneSizeId}
            className="mb-1 block text-[15px] font-semibold text-orange-950"
          >
            स्टोन का साइज क्या है?
          </label>
          <select
            id={stoneSizeId}
            name="stoneSize"
            value={stoneSize}
            onChange={(e) => setStoneSize(e.target.value)}
            className="w-full rounded-xl border-[1.5px] border-orange-200 bg-[#fffdfa] px-3.5 py-3 text-base text-[#231810] transition focus:border-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/15"
          >
            <option value="">स्टोन का साइज चुनें</option>
            {STONE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={cityId}
            className="mb-1 block text-[15px] font-semibold text-orange-950"
          >
            शहर का नाम *
          </label>
          <input
            id={cityId}
            name="city"
            type="text"
            autoComplete="address-level2"
            required
            maxLength={80}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="अपने शहर का नाम लिखें"
            className="w-full rounded-xl border-[1.5px] border-orange-200 bg-[#fffdfa] px-3.5 py-3 text-base text-[#231810] transition focus:border-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/15"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={busy}
        className="mt-5 w-full cursor-pointer rounded-full bg-[#2f7227] py-4 font-display text-xl font-bold text-white shadow-lg shadow-emerald-950/25 transition-all hover:bg-[#255b1e] active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {busy ? 'भेजा जा रहा है…' : 'अभी ऑर्डर करें'}
      </button>

      {successMsg ? (
        <p
          role="status"
          className="mt-2.5 min-h-[22px] text-center text-sm font-semibold text-[#2f7227]"
        >
          {successMsg}
        </p>
      ) : (
        <p
          role="alert"
          className="mt-2.5 min-h-[22px] text-center text-sm font-medium text-red-700"
        >
          {errorMsg}
        </p>
      )}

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
  );
}
