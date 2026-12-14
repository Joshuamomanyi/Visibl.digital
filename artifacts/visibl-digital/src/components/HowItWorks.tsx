import React from 'react';

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Enter Your URL & Scan",
      desc: "No account, no credit card. Just your website address."
    },
    {
      number: "02",
      title: "Agents run in parallel according",
      desc: "Five Claude-powered agents scan website, social, SEO, reviews, and competitors simultaneously."
    },
    {
      number: "03",
      title: "Receive score & Audit report",
      desc: "Our structural engineers convert database tracking into highly readable campaign blueprints."
    },
    {
      number: "04",
      title: "Customized Strategy & Execution",
      desc: "Get an instant score breaking down your online visibility and technical diagnostic breakdown."
    }
  ];

  return (
    <section id="how-it-works" className="relative z-10 px-4 sm:px-6 py-20 max-w-6xl mx-auto">
      <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">HOW IT WORKS</p>
      <h2 className="font-syne text-[26px] sm:text-[36px] md:text-[44px] font-extrabold text-brand-text text-center tracking-tight-custom mb-4 leading-tight">
        From Engine Diagnostics to Growth
      </h2>
      <p className="text-sm sm:text-base text-muted text-center max-w-[480px] mx-auto mb-12 leading-[1.6]">
        We bridge programmatic auditing architecture with real agency specialists who work on your ecosystem daily.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-[rgba(255,255,255,0.06)] rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.06)]">
        {steps.map((step, idx) => (
          <div key={idx} className="bg-surface p-8 transition-all duration-200 hover:bg-[linear-gradient(135deg,rgba(56,189,248,0.07)_0%,rgba(56,189,248,0.01)_100%)]">
            <div className="font-syne text-[38px] font-extrabold text-[rgba(255,255,255,0.09)] leading-none mb-3 tracking-tighter-custom">{step.number}</div>
            <p className="font-syne text-[15px] font-bold text-brand-text mb-2">{step.title}</p>
            <p className="text-xs sm:text-sm text-muted leading-[1.5]">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
