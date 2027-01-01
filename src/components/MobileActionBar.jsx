import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { clinicConfig } from '../data/clinicConfig';

export default function MobileActionBar() {
  return (
    <div
      className="mobile-action-bar md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#071930]/85 backdrop-blur-xl border-t border-white/15 px-3 pt-2 shadow-[0_-8px_32px_rgba(7,25,48,0.3)]"
      style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={clinicConfig.phoneHref}
          className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl bg-white/10 border border-white/15 text-white font-semibold text-xs active:scale-95 transition-transform whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-sky-300" />
          <span>Call</span>
        </a>

        <a
          href="#book-whatsapp"
          className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl bg-gradient-to-r from-sky-400 to-blue-500 text-[#071930] font-semibold text-xs shadow-lg shadow-sky-400/20 active:scale-95 transition-transform whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>

        <a
          href={clinicConfig.googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl bg-white/10 border border-white/15 text-white font-semibold text-xs active:scale-95 transition-transform whitespace-nowrap"
        >
          <MapPin className="w-4 h-4 text-sky-300" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
