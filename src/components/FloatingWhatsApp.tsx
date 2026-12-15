import { useEffect, useState, type MouseEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/format';
import { burstFromEvent } from '../utils/petalBurst';

const GENERAL_MESSAGE =
  'Halo Ibu Nanik (Dedik Keceng), saya ingin bertanya tentang tanaman hias / jasa taman [dari website]. Terima kasih.';

/** Floating WhatsApp shortcut that appears after the visitor starts scrolling. */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 380);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppUrl(GENERAL_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Tanya Ibu Nanik via WhatsApp"
      onClick={(e: MouseEvent<HTMLAnchorElement>) => burstFromEvent(e)}
      className={`group fixed bottom-5 right-5 z-40 transition-all duration-500 sm:bottom-7 sm:right-7 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <span aria-hidden="true" className="animate-ping-soft absolute inset-0 rounded-full bg-[#2B593F]" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#2B593F] text-white shadow-xl shadow-[#2B593F]/35 transition-transform group-hover:scale-110 group-hover:-rotate-6">
        <MessageCircle className="h-6 w-6" />
        <span className="absolute -right-0.5 -top-0.5 h-4 w-4 rounded-full border-2 border-white bg-[#C95D78]" />
      </span>
      <span className="pointer-events-none absolute right-[4.25rem] top-1/2 hidden -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#1C2620] opacity-0 shadow-lg transition-all group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Tanya Ibu Nanik via WA
      </span>
    </a>
  );
}
