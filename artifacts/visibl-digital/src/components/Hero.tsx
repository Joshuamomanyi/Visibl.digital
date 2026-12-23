import React from 'react';
import { Link } from 'wouter';
import { PHONE_DISPLAY, PHONE_TEL } from '@/config/contact';

export function Hero() {
  return (
    <>
      <div className="absolute top-[4%] left-1/2 -translate-x-1/2 w-[320px] sm:w-[560px] h-[320px] sm:h-[560px] rounded-full pointer-events-none blur-[60px] sm:blur-[80px] bg-[radial-gradient(circle,rgba(56,189,248,0.09)_0%,transparent_70%)] z-0"></div>
      <div className="absolute top-[35%] right-[2%] w-[260px] sm:w-[380px] h-[260px] sm:h-[380px] rounded-full pointer-events-none blur-[80px] bg-[radial-gradient(circle,rgba(124,92,252,0.07)_0%,transparent_70%)] z-0"></div>

      <section id="hero" className="relative z-10 min-h-[72dvh] flex flex-col items-center justify-center px-4 sm:px-8 pt-24 pb-10 text-center max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[rgba(56,189,248,0.24)] rounded-full text-[11px] sm:text-xs tracking-widest text-sky-custom bg-[rgba(56,189,248,0.06)] mb-4 sm:mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-custom dot-pulse"></span>
          FOUNDER-LED ONLINE PRESENCE AGENCY
        </div>

        <h1 className="font-syne text-[32px] sm:text-[44px] md:text-[52px] lg:text-[56px] xl:text-[64px] font-extrabold leading-[1] tracking-tighter-custom text-brand-text mb-4 max-w-5xl mx-auto">
          Helping SMEs get <span className="grad-text">found, trusted and chosen.</span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg font-light text-muted max-w-[720px] leading-[1.6] sm:leading-[1.65] mb-8 mx-auto">
          I help small and medium-sized businesses across Texas and the US improve how they show up on Google, in reviews and on social media.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/audit"
            className="inline-flex items-center justify-center h-[50px] px-8 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne text-[15px] font-bold whitespace-nowrap hover:shadow-[0_8px_24px_rgba(56,189,248,0.25)] transition-all duration-200 cursor-pointer"
          >
            Get Your Free Digital Audit &rarr;
          </Link>
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex items-center justify-center h-[50px] px-8 border border-[rgba(255,255,255,0.12)] bg-surface text-brand-text rounded-xl font-syne text-[15px] font-bold whitespace-nowrap hover:border-sky-custom/40 transition-all"
          >
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </>
  );
}
