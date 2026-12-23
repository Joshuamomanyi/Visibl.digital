import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { GoogleBusinessIcon, SeoCopyIcon, SocialMediaIcon } from '@/components/ServiceIcons';

const services = [
  {
    title: "Local SEO and Google Business Profile",
    desc: "Improve category signals, service areas, profile details and on-page local relevance for customers in Texas and beyond.",
    icon: <SeoCopyIcon />
  },
  {
    title: "Review Automation",
    desc: "Request and respond to customer reviews with a consistent process that supports trust and reputation.",
    icon: <GoogleBusinessIcon />
  },
  {
    title: "Social Media Management",
    desc: "Consistent project and before-and-after posts, review spotlights, seasonal content and holiday graphics designed in Canva.",
    icon: <SocialMediaIcon />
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
        You run the business; I help people find it.
      </p>

      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
