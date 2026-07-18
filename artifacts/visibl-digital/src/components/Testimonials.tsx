import React from 'react';
import { Star } from 'lucide-react';

const testimonialsRow1 = [
  {
    quote: "Joshua transformed our online presence completely. Within 3 months we were ranking on Google's first page.",
    name: "Sarah M.",
    title: "Restaurant Owner"
  },
  {
    quote: "The social media management service is exceptional. Engagement went up 200% in the first 6 weeks.",
    name: "Marcus T.",
    title: "Retail Store Owner"
  },
  {
    quote: "I no longer worry about our reputation online. The review system Joshua set up runs itself.",
    name: "Priya K.",
    title: "Spa Owner"
  },
  {
    quote: "Finally found someone who actually delivers results, not just promises. Our calls have doubled.",
    name: "Derek L.",
    title: "HVAC Contractor"
  },
  {
    quote: "Visibl Digital helped us go from invisible to the top 3 in our local Google Maps search.",
    name: "Amara J.",
    title: "Dental Clinic"
  },
  {
    quote: "The content they produce for us is on brand, consistent, and saves us hours every week.",
    name: "Carlos R.",
    title: "Fitness Studio Owner"
  }
];

// Duplicate items for infinite scroll illusion
const doubledRow1 = [...testimonialsRow1, ...testimonialsRow1];
const doubledRow2 = [...testimonialsRow1.slice().reverse(), ...testimonialsRow1.slice().reverse()];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative z-10 py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-12">
        <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">
          CLIENT RESULTS
        </p>
        <h2 className="font-syne text-[28px] sm:text-[36px] md:text-[44px] font-extrabold text-brand-text text-center tracking-tight-custom leading-tight">
          What Our Clients Say
        </h2>
      </div>

      <div className="relative w-full flex flex-col gap-6 group/container">
        
        {/* Row 1: Left */}
        <div className="flex w-fit hover:[animation-play-state:paused]">
          <div className="flex marquee-left gap-6 pr-6">
            {doubledRow1.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-[rgba(12,15,24,0.8)] backdrop-blur-md border border-[rgba(255,255,255,0.08)] rounded-2xl p-6 min-w-[280px] sm:min-w-[320px] max-w-[320px] flex flex-col transition-transform hover:-translate-y-1 hover:border-sky-custom/30"
              >
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-[#f5a623] text-[#f5a623]" />
                  ))}
                </div>
                <p className="text-sm text-muted italic mb-6 flex-grow leading-relaxed">
                  "{item.quote}"
                </p>
                <div>
                  <div className="font-syne text-sm font-bold text-brand-text">{item.name}</div>
                  <div className="text-xs text-muted">{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Right */}
        <div className="flex w-fit hover:[animation-play-state:paused]">
          <div className="flex marquee-right gap-6 pr-6">
            {doubledRow2.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-[rgba(12,15,24,0.8)] backdrop-blur-md border border-[rgba(255,255,255,0.08)] rounded-2xl p-6 min-w-[280px] sm:min-w-[320px] max-w-[320px] flex flex-col transition-transform hover:-translate-y-1 hover:border-violet-custom/30"
              >
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-[#f5a623] text-[#f5a623]" />
                  ))}
                </div>
                <p className="text-sm text-muted italic mb-6 flex-grow leading-relaxed">
                  "{item.quote}"
                </p>
                <div>
                  <div className="font-syne text-sm font-bold text-brand-text">{item.name}</div>
                  <div className="text-xs text-muted">{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gradients on edges to fade out the scrolling cards */}
        <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-48 bg-gradient-to-r from-brand-bg to-transparent pointer-events-none z-10"></div>
        <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-48 bg-gradient-to-l from-brand-bg to-transparent pointer-events-none z-10"></div>
      </div>
    </section>
  );
}
