import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../data/translations';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenOrderModal: (categoryId?: string) => void;
}

export default function Header({
  lang,
  onChangeLang,
  onOpenOrderModal,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  const navLinks = [
    { label: t.about, href: '#about' },
    { label: t.products, href: '#products' },
    { label: t.whyUs, href: '#why-us' },
    { label: t.contact, href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E3ECE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-xl font-extrabold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A884] rounded-sm"
        >
          <span className="text-[#00A884]">{t.brandFirst}</span>
          {lang === 'ta' ? ' ' : ''}
          <span className="text-[#232B27]">{t.brandSecond}</span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-[13px] font-display font-bold tracking-wide text-[#2E3833]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#00A884] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#00A884] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A884] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Top-Corner Language Switcher (English | தமிழ்) + Primary Order Action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 lg:pl-6 lg:border-l lg:border-[#E3ECE7]">
          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center p-0.5 bg-[#EAF4EE] border border-[#D3E5DA] rounded-lg shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1.5 text-xs font-display font-bold rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A884] ${
                lang === 'en'
                  ? 'bg-white text-[#1E2925] shadow-xs'
                  : 'text-[#44514A] hover:text-[#1E2925]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ta')}
              aria-pressed={lang === 'ta'}
              className={`px-2.5 py-1.5 text-xs font-display font-bold rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A884] ${
                lang === 'ta'
                  ? 'bg-white text-[#1E2925] shadow-xs'
                  : 'text-[#44514A] hover:text-[#1E2925]'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenOrderModal()}
            className="hidden sm:inline-flex px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-display font-bold text-white bg-[#D94709] hover:bg-[#BF3C05] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D94709]"
          >
            {t.orderNow}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            className="lg:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#232B27] hover:bg-[#EAF4EE] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A884]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-white border-t border-[#E3ECE7] px-4 py-4 flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 px-3 text-sm font-display font-bold text-[#232B27] hover:bg-[#EAF4EE] hover:text-[#00876A] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenOrderModal();
            }}
            className="mt-2 sm:hidden w-full py-3 px-4 rounded-full bg-[#D94709] hover:bg-[#BF3C05] text-white font-display font-bold text-sm text-center cursor-pointer"
          >
            {t.orderNow}
          </button>
        </nav>
      )}
    </header>
  );
}
