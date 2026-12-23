import React from 'react';
import { Link } from 'wouter';
import { PHONE_DISPLAY, PHONE_TEL } from '@/config/contact';

export function FinalCTA() {
  return (
    <section id="contact" className="relative z-10 py-24 w-full flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full pointer-events-none blur-[100px] bg-[radial-gradient(circle,rgba(56,189,248,0.1)_0%,transparent_70%)] z-0"></div>

      <div className="relative z-10 px-4 sm:px-6 max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[rgba(56,189,248,0.24)] rounded-full text-[11px] sm:text-xs tracking-widest text-sky-custom bg-[rgba(56,189,248,0.06)] mb-8">
          READY TO GROW?
        </div>

        <h2 className="font-syne text-[36px] sm:text-[48px] md:text-[64px] font-extrabold text-brand-text tracking-tight-custom leading-tight mb-6">
          Ready to Get More Local Calls?
        </h2>

        <p className="text-sm sm:text-base md:text-lg text-muted max-w-[500px] mx-auto mb-10 leading-[1.6]">
          Start with a free review of your Google profile, reviews, website and social presence.
        </p>

        <Link
          href="/audit"
          className="inline-flex items-center justify-center h-14 px-10 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne text-base font-bold hover:shadow-[0_8px_32px_rgba(56,189,248,0.3)] transition-all duration-300 hover:-translate-y-1 cursor-pointer"
        >
          Get Your Free Digital Audit &rarr;
        </Link>

        <div className="mt-6 text-sm text-muted">
          Or call{' '}
          <a href={`tel:${PHONE_TEL}`} data-sound="success" className="text-sky-custom hover:underline transition-all">
            {PHONE_DISPLAY}
          </a>
          {' '}or email{' '}
          <a href="mailto:info@visibl.digital" className="text-sky-custom hover:underline transition-all">
            info@visibl.digital
          </a>
        </div>
      </div>
    </section>
  );
}
