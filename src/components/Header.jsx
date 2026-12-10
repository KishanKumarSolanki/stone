const NAV_LINKS = [
  { href: '#problems', label: 'लक्षण व समाधान' },
  { href: '#why', label: 'विशेषताएँ' },
  { href: '#herbs', label: 'जड़ी-बूटियाँ' },
  { href: '#quality', label: 'गुणवत्ता' },
  { href: '#testimonials', label: 'अनुभव' },
  { href: '#faq', label: 'FAQ' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-orange-200/80 bg-[#fffaf4]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          aria-label="स्वस्थ भारत हर्बल – होम"
          className="flex items-center gap-2.5 group"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50/90 p-1 ring-1 ring-orange-200/80 transition-transform group-hover:scale-105">
            <img
              src="/images/logo-cropped.webp"
              width="45"
              height="63"
              alt="Swasth Bharat Herbal logo"
              className="h-9 w-auto object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-lg sm:text-xl font-extrabold text-[#9e4508]">
              स्वस्थ भारत हर्बल
            </span>
            <span className="block text-[11px] font-semibold tracking-widest text-[#2f7227]">
              SWASTH BHARAT HERBAL
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-orange-950/80">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-orange-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#order"
          className="inline-flex items-center justify-center rounded-full bg-[#2f7227] px-5 py-2.5 font-display text-sm sm:text-base font-bold text-white shadow-md shadow-emerald-950/20 transition-all hover:-translate-y-0.5 hover:bg-[#255b1e] active:translate-y-0"
        >
          अभी ऑर्डर करें
        </a>
      </div>
    </header>
  );
}
