import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: "Social Media Management",
    desc: "Keeping your pages active, engaging, and growing so you stay top-of-mind with your customers.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 4C9.5 4 7.2 4.8 5.5 6M18.5 6C16.8 4.8 14.5 4 12 4M21 9C18.6 7 15.4 6 12 6C8.6 6 5.4 7 3 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7.5 13C7.5 11.067 9.067 9.5 11 9.5H13C14.933 9.5 16.5 11.067 16.5 13C16.5 14.933 14.933 16.5 13 16.5H11C9.6 16.5 8.4 15.65 7.85 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11 16.5V19.5L8.5 17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    title: "Content Production",
    desc: "High-quality, custom visuals and posts tailored specifically to your brand's voice and audience.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 6L14 10.5M12 6L10 10.5M12 6V2M20.5 8.5L16 11M20.5 8.5L17.5 7M20.5 8.5L22 7M20.5 15.5L16 13M20.5 15.5L17.5 17M20.5 15.5L22 17M12 18L14 13.5M12 18L10 13.5M12 18V22M3.5 15.5L8 13M3.5 15.5L6.5 17M3.5 15.5L2 17M3.5 8.5L8 11M3.5 8.5L6.5 7M3.5 8.5L2 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 6L16.5 8M10 6L7.5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: "Website SEO & Copy",
    desc: "Sharpening your website's messaging and search ranking so when people look for you, they actually find you.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2"/>
        <path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 10L14 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8 13L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M9 7L12 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: "Google Business & Review Management",
    desc: "Optimizing your local footprint and managing your reputation to turn searchers into buyers.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C8.13401 2 5 5.13401 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13401 15.866 2 12 2Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 11.5L10.5 12.5L11 10.5L9.5 9H11.5L12 7L12.5 9H14.5L13 10.5L13.5 12.5L12 11.5Z" fill="currentColor"/>
      </svg>
    )
  }
];

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.service-card');
          cards.forEach((card, i) => {
            setTimeout(() => {
              card.classList.remove('opacity-0', 'translate-y-[30px]');
              card.classList.add('opacity-100', 'translate-y-0');
            }, i * 100);
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.15 });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="relative z-10 px-4 sm:px-6 py-24 max-w-6xl mx-auto">
      <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">
        SPECIALIZED VISIBILITY SERVICES
      </p>
      <h2 className="font-syne text-[28px] sm:text-[36px] md:text-[44px] font-extrabold text-brand-text text-center tracking-tight-custom mb-4 leading-tight">
        Specialized Visibility Services
      </h2>
      <p className="text-sm sm:text-base text-muted text-center max-w-[480px] mx-auto mb-16 leading-[1.6]">
        You run the business; we make sure people see it.
      </p>

      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, idx) => (
          <div 
            key={idx} 
            className="service-card opacity-0 translate-y-[30px] transition-all duration-700 ease-out premium-card bg-surface border border-[rgba(255,255,255,0.06)] rounded-2xl p-8 group relative overflow-hidden flex flex-col justify-start"
          >
            <div className="w-12 h-12 rounded-2xl bg-sky-custom/10 text-sky-custom flex items-center justify-center mb-6">
              {service.icon}
            </div>
            <h3 className="font-syne text-xl font-bold text-brand-text mb-3">
              {service.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed mb-6">
              {service.desc}
            </p>
            <div className="mt-auto self-end opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
              <ArrowRight className="w-5 h-5 text-sky-custom" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
