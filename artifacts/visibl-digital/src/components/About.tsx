import React, { useEffect, useRef } from 'react';

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('opacity-0', 'translate-y-[40px]');
          entry.target.classList.add('opacity-100', 'translate-y-0');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const openAuditModal = () => {
    window.dispatchEvent(new CustomEvent('open-audit-modal'));
  };

  return (
    <section id="about" className="relative z-10 px-4 sm:px-6 py-24 max-w-6xl mx-auto">
      <div
        ref={containerRef}
        className="opacity-0 translate-y-[40px] transition-all duration-1000 ease-out"
      >
        <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">
          WHO IS BEHIND VISIBL DIGITAL?
        </p>
        <h2 className="font-syne text-[28px] sm:text-[36px] md:text-[44px] font-extrabold text-brand-text text-center tracking-tight-custom mb-16 leading-tight">
          Who is Behind Visibl Digital?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div className="bg-surface-2 border border-[rgba(255,255,255,0.06)] rounded-2xl p-8 max-w-md mx-auto w-full flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sky-custom to-violet-custom flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(56,189,248,0.2)]">
              <span className="font-syne text-4xl font-extrabold text-white">J</span>
            </div>

            <h3 className="font-syne text-2xl font-bold text-brand-text mb-1">Joshua</h3>
            <p className="text-sm text-muted mb-6">Founder, Visibl Digital</p>

            <div className="w-full h-px bg-gradient-to-r from-transparent via-sky-custom/30 to-transparent mb-6"></div>

            <div className="flex justify-center items-center gap-8 w-full">
              <div>
                <div className="font-syne text-xl font-bold text-brand-text">4+ Years</div>
                <div className="text-xs text-muted">Experience</div>
              </div>
              <div className="w-px h-8 bg-[rgba(255,255,255,0.1)]"></div>
              <div>
                <div className="font-syne text-xl font-bold text-brand-text">Digital Growth</div>
                <div className="text-xs text-muted">Specialist</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-base text-brand-text leading-relaxed">
              Hi, I'm Joshua. I specialize in helping founders step back from the day-to-day grind of managing their digital presence. My goal is simple: handle the heavy lifting of your online visibility so you can focus entirely on running and expanding your business.
            </p>

            <ul className="space-y-4 py-4">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-sky-custom mt-2 shadow-[0_0_8px_rgba(56,189,248,0.8)]"></span>
                <span className="text-muted text-sm sm:text-base leading-relaxed">
                  SEO & content strategy tailored for local markets
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-sky-custom mt-2 shadow-[0_0_8px_rgba(56,189,248,0.8)]"></span>
                <span className="text-muted text-sm sm:text-base leading-relaxed">
                  Social media management that actually drives engagement
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-sky-custom mt-2 shadow-[0_0_8px_rgba(56,189,248,0.8)]"></span>
                <span className="text-muted text-sm sm:text-base leading-relaxed">
                  Reputation systems that turn happy customers into reviews
                </span>
              </li>
            </ul>

            <button
              onClick={openAuditModal}
              className="inline-flex items-center gap-2 text-sky-custom font-syne font-bold hover:text-white transition-colors group cursor-pointer bg-transparent border-0 p-0"
            >
              Let's work together <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
