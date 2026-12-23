import { Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL } from '@/config/contact';

export function StickyCall() {
  return (
    <a
      href={`tel:${PHONE_TEL}`}
      aria-label={`Call Visibl Digital at ${PHONE_DISPLAY}`}
      data-sound="success"
      className="fixed bottom-4 left-4 right-4 z-[60] sm:hidden h-12 rounded-xl bg-gradient-to-r from-sky-custom to-violet-custom text-white font-syne font-bold text-sm items-center justify-center gap-2 shadow-[0_8px_32px_rgba(56,189,248,0.28)] flex"
    >
      <Phone className="w-4 h-4" />
      Call {PHONE_DISPLAY}
    </a>
  );
}
