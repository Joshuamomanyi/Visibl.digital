import React from 'react';
import { ArrowRight } from 'lucide-react';

const articles = [
  {
    tag: "LEAD RETENTION",
    title: "The Hidden Cost of Broken Social Links",
    desc: "Broken profile pathways drop structural user trust loops. Learn how mismatched layouts break cross-channel pipeline efficiency maps."
  },
  {
    tag: "REPUTATION LAYER",
    title: "How to Structure an Automated Google Review Loop That Actually Works",
    desc: "Discover the event webhook triggers that automatically gather verified high-intent local customer feedback profiles smoothly."
  },
  {
    tag: "SEARCH FORECASTING",
    title: "SGE & AI Search: How to Ensure Your Business Stays Searchable in 2026",
    desc: "As classic layouts shift toward generative answers, ensure your technical entity map references stay verified in structural databases."
  }
];

export function Blog() {
  return (
    <section id="blog" className="relative z-10 px-4 sm:px-6 py-20 max-w-6xl mx-auto">
      <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">KNOWLEDGE ARCHIVE</p>
      <h2 className="font-syne text-[26px] sm:text-[36px] md:text-[44px] font-extrabold text-brand-text text-center tracking-tight-custom mb-4 leading-tight">
        Strategic Industry Analysis
      </h2>
      <p className="text-sm sm:text-base text-muted text-center max-w-[480px] mx-auto mb-12 leading-[1.6]">
        Read architectural technical deep-dives focused on modern conversion engineering and algorithm updates.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {articles.map((article, idx) => (
          <div key={idx} className="premium-card p-6 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-semibold text-sky-custom tracking-wider bg-[rgba(56,189,248,0.1)] border border-[rgba(56,189,248,0.22)] rounded-full px-2.5 py-0.5 inline-block mb-4">
                {article.tag}
              </span>
              <h3 className="font-syne text-base font-bold text-brand-text mb-2.5 leading-snug">{article.title}</h3>
              <p className="text-xs text-muted leading-relaxed mb-4">{article.desc}</p>
            </div>
            <a href="#" className="text-xs text-sky-custom font-medium inline-flex items-center gap-1 hover:underline mt-auto group">
              Read article <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
