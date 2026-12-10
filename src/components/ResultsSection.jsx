const REPORT_COMPARISONS = [
  {
    title: 'अल्ट्रासाउंड रिपोर्ट तुलना (पहले और बाद में)',
    subtitle: 'ग्राहक द्वारा साझा की गई अल्ट्रासाउंड रिपोर्ट का तुलनात्मक विवरण',
    image: '/images/before%20after.webp',
    width: 640,
    height: 537,
    alt: 'Stone Nil उपयोग से पहले और बाद की अल्ट्रासाउंड रिपोर्ट तुलना',
  },
  {
    title: 'केस रिपोर्ट तुलना (पहले बनाम बाद में)',
    subtitle: 'सोनोग्राफी रिपोर्ट आधारित केस स्टडी उदाहरण',
    image: '/images/effects.webp',
    width: 640,
    height: 585,
    alt: 'सोनोग्राफी रिपोर्ट के पहले और बाद के परिणाम की तुलना',
  },
];

export default function ResultsSection() {
  return (
    <section
      id="results"
      className="border-t border-orange-200/70 bg-gradient-to-b from-[#fff7ed] to-[#fffaf4] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-[#9e4508] ring-1 ring-orange-200">
            रिपोर्ट परिणाम
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-orange-900">
            पहले और बाद की रिपोर्ट तुलना
          </h2>
          <p className="mt-2 text-base sm:text-lg text-[#5c361c]">
            साझा किए गए अल्ट्रासाउंड रिपोर्ट उदाहरण। पूरी तस्वीर देखने के लिए
            रिपोर्ट पर टैप करें।
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {REPORT_COMPARISONS.map((item) => (
            <article
              key={item.image}
              className="group overflow-hidden rounded-3xl border border-orange-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-lg hover:shadow-orange-900/10"
            >
              <a
                href={item.image}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="overflow-hidden bg-orange-50/50">
                  <img
                    src={item.image}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    alt={item.alt}
                    className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-orange-200/80 bg-[#fff7ed]/70 px-5 py-3.5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-orange-900">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5c361c]">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#2f7227] px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white transition-colors group-hover:bg-[#255b1e]">
                    बड़ा देखें ↗
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-3xl rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-center text-xs sm:text-sm font-medium text-[#5c361c]">
          नोट: ये परिणाम संबंधित व्यक्ति की रिपोर्ट पर आधारित हैं। हर व्यक्ति में
          परिणाम अलग हो सकते हैं। किसी भी स्वास्थ्य समस्या के लिए डॉक्टर की सलाह
          अवश्य लें।
        </p>
      </div>
    </section>
  );
}
