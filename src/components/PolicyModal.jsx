const POLICY_CONTENT = {
  privacy: {
    title: 'गोपनीयता नीति (Privacy Policy)',
    body: [
      'स्वस्थ भारत हर्बल आपकी व्यक्तिगत जानकारी (नाम, मोबाइल नंबर और पता) का उपयोग केवल आपके ऑर्डर की पुष्टि, डिलीवरी और ग्राहक सहायता के लिए करता है।',
      'हम आपकी जानकारी किसी तीसरे पक्ष को बिना आपकी अनुमति के नहीं बेचते या साझा नहीं करते (सिवाय डिलीवरी पार्टनर के, जो ऑर्डर पहुँचाने के लिए आवश्यक है)।',
      'किसी भी प्रश्न के लिए info@swasthbharatherbal.com पर संपर्क करें।',
    ],
  },
  terms: {
    title: 'नियम व शर्तें (Terms & Conditions)',
    body: [
      'Stone Nil एक आयुर्वेदिक हर्बल उत्पाद है। यह किसी रोग के निदान, उपचार, इलाज या रोकथाम के लिए नहीं है।',
      'उत्पाद का उपयोग लेबल पर दिए गए निर्देशों और चिकित्सक की सलाह के अनुसार करें।',
      'ऑर्डर की पुष्टि फ़ोन कॉल द्वारा की जाएगी। गलत या अधूरा पता होने पर ऑर्डर रद्द हो सकता है।',
    ],
  },
  refund: {
    title: '30 दिन रिफंड नीति (Refund Policy)',
    body: [
      'यदि आप उत्पाद से संतुष्ट नहीं हैं, तो डिलीवरी की तारीख से 30 दिनों के भीतर रिफंड का अनुरोध कर सकते हैं।',
      'रिफंड प्रक्रिया शुरू करने के लिए कृपया अपने ऑर्डर विवरण के साथ info@swasthbharatherbal.com पर ईमेल करें।',
      'नियम व शर्तें लागू।',
    ],
  },
};

export default function PolicyModal({ activeTab, onSelectTab, onClose }) {
  if (!activeTab) return null;

  const current = POLICY_CONTENT[activeTab] || POLICY_CONTENT.privacy;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-orange-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-orange-100 pb-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'privacy', label: 'गोपनीयता' },
              { id: 'terms', label: 'नियम व शर्तें' },
              { id: 'refund', label: 'रिफंड नीति' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1 text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-orange-600 text-white'
                    : 'bg-orange-50 text-orange-900 hover:bg-orange-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="बंद करें"
            className="cursor-pointer rounded-full p-1.5 text-orange-950/60 hover:bg-orange-50 hover:text-orange-900"
          >
            ✕
          </button>
        </div>

        <h3 className="mt-4 font-display text-xl font-extrabold text-orange-900">
          {current.title}
        </h3>
        <div className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-orange-950/80">
          {current.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full cursor-pointer rounded-full bg-[#2f7227] py-2.5 font-display text-base font-bold text-white hover:bg-[#255b1e]"
        >
          ठीक है
        </button>
      </div>
    </div>
  );
}
