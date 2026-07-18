import React from 'react';

export function Hero() {
  const scrollToScan = () => {
    document.getElementById('scan')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="absolute top-[4%] left-1/2 -translate-x-1/2 w-[320px] sm:w-[560px] h-[320px] sm:h-[560px] rounded-full pointer-events-none blur-[60px] sm:blur-[80px] bg-[radial-gradient(circle,rgba(56,189,248,0.09)_0%,transparent_70%)] z-0"></div>
      <div className="absolute top-[35%] right-[2%] w-[260px] sm:w-[380px] h-[260px] sm:h-[380px] rounded-full pointer-events-none blur-[80px] bg-[radial-gradient(circle,rgba(124,92,252,0.07)_0%,transparent_70%)] z-0"></div>

      <section id="hero" className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center px-4 sm:px-8 pt-28 pb-16 text-center max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[rgba(56,189,248,0.24)] rounded-full text-[11px] sm:text-xs tracking-widest text-sky-custom bg-[rgba(56,189,248,0.06)] mb-6 sm:mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-custom dot-pulse"></span>
          DIGITAL ENGINE COMPANION AGENCY
        </div>

        <h1 className="font-syne text-[40px] sm:text-[64px] md:text-[80px] lg:text-[96px] xl:text-[110px] font-extrabold leading-[1] md:leading-[0.95] tracking-tighter-custom text-brand-text mb-6 max-w-5xl mx-auto">
          Stop Being a <br />
          <span className="grad-text">Best-Kept Secret.</span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg font-light text-muted max-w-[720px] leading-[1.6] sm:leading-[1.65] mb-10 mx-auto">
          Visibl Digital helps brands turn dormant online spaces into active, thriving customer communities.
        </p>

        <button
          onClick={scrollToScan}
          className="inline-flex items-center justify-center h-[50px] px-8 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne text-[15px] font-bold whitespace-nowrap hover:shadow-[0_8px_24px_rgba(56,189,248,0.25)] transition-all duration-200 cursor-pointer"
        >
          Let's Talk &rarr;
        </button>
      </section>
    </>
  );
}
