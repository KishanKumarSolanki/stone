export default function Footer({ onOpenPolicy }) {
  return (
    <footer className="bg-[#231209] pt-12 pb-28 md:pb-12 text-orange-100/85 text-[15px]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <h4 className="font-display text-lg font-bold text-white">
              स्वस्थ भारत हर्बल
            </h4>
            <p className="mt-2 max-w-md leading-relaxed text-orange-100/80">
              हमारा उद्देश्य प्राकृतिक उत्पादों के माध्यम से हर घर तक आयुर्वेद
              और बेहतर स्वास्थ्य की जानकारी पहुँचाना है।
            </p>
            <p className="mt-3 leading-relaxed">
              <span className="inline-block rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-950">
                [FILL: कंपनी का पूरा नाम]
              </span>
              <br />
              <span className="mt-1 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-950">
                [FILL: पूरा पता]
              </span>
              <br />
              <span className="mt-1 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-950">
                [FILL: आयुर्वेदिक ड्रग लाइसेंस नंबर]
              </span>{' '}
              ·{' '}
              <span className="mt-1 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-950">
                [FILL: निर्माता का नाम]
              </span>
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-lg font-bold text-white">
              संपर्क करें
            </h4>
            <ul className="mt-2.5 space-y-2">
              <li>
                <a
                  href="mailto:info@swasthbharatherbal.com"
                  className="hover:text-amber-200 transition-colors"
                >
                  info@swasthbharatherbal.com
                </a>
              </li>
              <li>
                <span className="inline-block rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-950">
                  [FILL: फ़ोन नंबर]
                </span>
              </li>
              <li>
                <a
                  href="#order"
                  className="font-semibold text-amber-200 hover:underline"
                >
                  अभी ऑर्डर करें
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-lg font-bold text-white">
              नीतियाँ
            </h4>
            <ul className="mt-2.5 space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('privacy')}
                  className="cursor-pointer hover:text-amber-200 transition-colors"
                >
                  गोपनीयता नीति
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('terms')}
                  className="cursor-pointer hover:text-amber-200 transition-colors"
                >
                  नियम व शर्तें
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('refund')}
                  className="cursor-pointer hover:text-amber-200 transition-colors"
                >
                  रिफंड नीति
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 space-y-2 border-t border-orange-200/15 pt-6 text-[13.5px] leading-relaxed text-orange-200/70">
          <p>
            <strong className="text-orange-100">अस्वीकरण:</strong> यह एक
            आयुर्वेदिक हर्बल उत्पाद है। यह किसी रोग के निदान, उपचार, इलाज या
            रोकथाम के लिए नहीं है। परिणाम व्यक्ति के अनुसार अलग हो सकते हैं।
            किसी भी स्वास्थ्य समस्या के लिए डॉक्टर से सलाह लें।
          </p>
          <p>
            <strong className="text-orange-100">Disclaimer:</strong> This
            product is an Ayurvedic herbal formulation. It is not intended to
            diagnose, treat, cure, or prevent any disease. Results may vary from
            person to person. Please consult a qualified healthcare professional
            for medical advice.
          </p>
          <p className="pt-1 text-orange-200/60">
            © 2026 Swasth Bharat Herbal. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
