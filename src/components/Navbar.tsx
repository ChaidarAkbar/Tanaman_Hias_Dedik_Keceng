import { useEffect, useState } from 'react';
import { Flower2, Menu, ShieldCheck, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface NavbarProps {
  activeView: 'store' | 'admin';
  onOpenAdmin: () => void;
  onBackToStore: (sectionId?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Beranda', id: 'beranda' },
  { label: 'Katalog', id: 'katalog' },
  { label: 'Jasa Taman', id: 'jasa-taman' },
  { label: 'Perawatan', id: 'perawatan' },
  { label: 'Ulasan', id: 'ulasan' },
];

export function Navbar({ activeView, onOpenAdmin, onBackToStore }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  // Subtle shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the menu item of the section currently on screen
  useEffect(() => {
    if (activeView !== 'store') return;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [activeView]);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (activeView !== 'store') {
      onBackToStore(sectionId);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-[#E3E0D6] bg-[#F7F6F1]/90 shadow-[0_6px_24px_-12px_rgba(28,38,32,0.25)]'
          : 'border-transparent bg-[#F7F6F1]/70'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('beranda')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2B593F] text-white shadow-xs transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-105">
            <Flower2 className="h-5 w-5 text-[#F9EBF0]" />
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-semibold text-[#1C2620]">
              {BUSINESS_INFO.shortName}
            </span>
            <span className="block text-[11px] font-medium text-[#526058]">
              Tanaman Hias • Splendid Malang
            </span>
          </div>
        </button>

        {/* Desktop nav */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === 'store' && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EBF1EC] text-[#2B593F]'
                    : 'text-[#1C2620]/80 hover:bg-[#EBF1EC]/70 hover:text-[#2B593F]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#C95D78] transition-all duration-300 ${
                    isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Admin + mobile menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              if (activeView === 'admin') onBackToStore('beranda');
              else onOpenAdmin();
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
              activeView === 'admin'
                ? 'bg-[#2B593F] text-white shadow-xs'
                : 'border border-[#D4DCD6] bg-white text-[#2B593F] hover:border-[#2B593F] hover:bg-[#EBF1EC]'
            }`}
            title="Panel Admin Ibu Nanik"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{activeView === 'admin' ? 'Lihat Toko' : 'Panel Admin'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E3E0D6] bg-white text-[#1C2620] md:hidden"
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="animate-modal border-t border-[#E3E0D6] bg-white px-4 pb-4 pt-2 shadow-lg md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === 'store' && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium ${
                    isActive ? 'bg-[#EBF1EC] text-[#2B593F]' : 'text-[#1C2620] hover:bg-[#EBF1EC]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-2 w-2 rounded-full bg-[#C95D78]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
