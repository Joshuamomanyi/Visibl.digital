import React, { useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { AUTHOR_NAME } from '@/config/author';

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

  return (
    <section id="about" className="relative z-10 px-4 sm:px-6 py-24 max-w-6xl mx-auto">
      <div
        ref={containerRef}
        className="opacity-0 translate-y-[40px] transition-all duration-1000 ease-out"
      >
        <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">
          WHO IS BEHIND VISIBL DIGITAL?
        </p>
        <h1 className="font-syne text-[28px] sm:text-[36px] md:text-[44px] font-extrabold text-brand-text text-center tracking-tight-custom mb-16 leading-tight">
          Who is Behind Visibl Digital?
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div className="bg-surface-2 border border-[rgba(255,255,255,0.06)] rounded-2xl p-8 max-w-md mx-auto w-full flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sky-custom to-violet-custom flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(56,189,248,0.2)]">
              <span className="font-syne text-4xl font-extrabold text-[var(--sky-on)]">{AUTHOR_NAME.slice(0,1)}</span>
            </div>

            <h3 className="font-syne text-2xl font-bold text-brand-text mb-1">{AUTHOR_NAME}</h3>
            <p className="text-sm text-muted mb-6">Founder, Visibl Digital</p>

            <div className="w-full h-px bg-gradient-to-r from-transparent via-sky-custom/30 to-transparent mb-6"></div>

            <p className="text-sm text-muted text-center">
              Founder of Visibl Digital
              {/* TODO-CONFIRM: confirm a short personal bio and preferred public biography details. */}
            </p>
          </div>

          <div className="space-y-6">
            <p className="text-base text-brand-text leading-relaxed">
              Hi, I'm {AUTHOR_NAME}. I help founders step back from the day-to-day work of managing their online presence. I handle practical visibility work so you can focus on running and growing your business.
            </p>

            <ul className="space-y-4 py-4">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-sky-custom mt-2 shadow-[0_0_8px_rgba(56,189,248,0.8)]"></span>
                <span className="text-muted text-sm sm:text-base leading-relaxed">
                  Social media strategy and content calendars
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-sky-custom mt-2 shadow-[0_0_8px_rgba(56,189,248,0.8)]"></span>
                <span className="text-muted text-sm sm:text-base leading-relaxed">
                  Short-form video, Canva graphics and AI-assisted publishing
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-sky-custom mt-2 shadow-[0_0_8px_rgba(56,189,248,0.8)]"></span>
                <span className="text-muted text-sm sm:text-base leading-relaxed">
                  SEO, local search content and practical review workflows
                </span>
              </li>
            </ul>

            <Link
              href="/audit"
              className="theme-hover-text inline-flex items-center gap-2 text-sky-custom font-syne font-bold transition-colors group cursor-pointer bg-transparent border-0 p-0"
            >
              Let's work together <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
