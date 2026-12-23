import React from 'react';

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Free Audit",
      desc: "Share your website so I can review your core online presence."
    },
    {
      number: "02",
      title: "I Show the Gaps",
      desc: "I explain what is holding back Google visibility, reviews, response time or social activity."
    },
    {
      number: "03",
      title: "I Fix and Manage",
      desc: "Local SEO, review workflows, and consistent social content are handled in an agreed plan."
    },
    {
      number: "04",
      title: "Monthly Report",
      desc: "Receive a clear monthly summary of work completed and key changes to monitor."
    }
  ];

  return (
    <section id="how-it-works" className="relative z-10 px-4 sm:px-6 py-20 max-w-6xl mx-auto">
      <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">HOW IT WORKS</p>
      <h2 className="font-syne text-[26px] sm:text-[36px] md:text-[44px] font-extrabold text-brand-text text-center tracking-tight-custom mb-4 leading-tight">
        From Engine Diagnostics to Growth
      </h2>
      <p className="text-sm sm:text-base text-muted text-center max-w-[480px] mx-auto mb-12 leading-[1.6]">
        I connect a clear audit with practical work you can understand and approve.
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
