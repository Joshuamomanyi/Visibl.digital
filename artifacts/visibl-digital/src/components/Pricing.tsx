import React from 'react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Standard Partner",
    price: "$999",
    featured: false,
    features: [
      "2 Managed Social Profiles",
      "On-page Technical SEO Fixes",
      "Reputation & Review Alerts",
      "Monthly Comprehensive Audits"
    ]
  },
  {
    name: "Growth Partner",
    price: "$1,999",
    featured: true,
    badge: "MOST POPULAR",
    features: [
      "4 Managed Social Profiles",
      "Bi-weekly Strategic Copy Engine",
      "Complete Review Loop Setups",
      "Google & Meta Spend Oversight",
      "Dedicated Team Slack Channel"
    ]
  },
  {
    name: "Complete Takeover",
    price: "$3,499",
    featured: false,
    features: [
      "Full Ecosystem Ownership",
      "Weekly Organic Search Articles",
      "Active Ad Scale Optimization",
      "Weekly Custom AI Presence Scanning"
    ]
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="relative z-10 px-4 sm:px-6 py-20 max-w-6xl mx-auto">
      <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">INVESTMENT SCHEMAS</p>
      <h2 className="font-syne text-[26px] sm:text-[36px] md:text-[44px] font-extrabold text-brand-text text-center tracking-tight-custom mb-4 leading-tight">
        Predictable Scale Retainers
      </h2>
      <p className="text-sm sm:text-base text-muted text-center max-w-[480px] mx-auto mb-12 leading-[1.6]">
        Clear investment structures calibrated directly against execution velocity and target channel volume requirements.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-4">
        {plans.map((plan, idx) => (
          <div 
            key={idx} 
            className={`p-7 rounded-2xl flex flex-col justify-between ${
              plan.featured ? 'featured-plan-card relative md:-translate-y-2' : 'premium-card'
            }`}
          >
            {plan.featured && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-sky-custom text-[10px] font-bold tracking-widest text-[var(--sky-on)] px-3 py-1 rounded-full shadow-[0_0_12px_rgba(56,189,248,0.5)]">
                {plan.badge}
              </div>
            )}
            <div>
              <h3 className="font-syne text-sm font-bold text-brand-text mb-1">{plan.name}</h3>
              <div className="font-syne text-[32px] font-extrabold tracking-tight-custom text-brand-text mb-0.5">{plan.price}</div>
              <p className="text-xs text-muted mb-5">per month, flat rate</p>
              
              <ul className="space-y-3 border-t border-[rgba(255,255,255,0.06)] pt-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="text-xs text-muted flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-custom mt-1.5 flex-shrink-0"></span> 
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <button 
              onClick={() => document.getElementById('hero-audit')?.scrollIntoView({ behavior: 'smooth' })}
              className={`w-full mt-8 h-10 rounded-lg text-xs font-syne font-bold transition-all duration-200 ${
                plan.featured 
                  ? 'bg-gradient-to-br from-sky-custom to-violet-custom text-white hover:shadow-[0_4px_16px_rgba(56,189,248,0.25)]' 
                  : 'bg-transparent border border-[rgba(255,255,255,0.15)] text-brand-text hover:bg-[rgba(255,255,255,0.05)]'
              }`}
            >
              Deploy Retainer
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
