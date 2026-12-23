import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How long does local SEO take?',
    answer: 'Local SEO timelines vary by competition, location and the condition of the existing profile and website. Improvements are generally monitored month to month rather than promised for a fixed date.'
  },
  {
    question: 'What is included in the free audit?',
    answer: 'The audit reviews available signals such as Google Business Profile details, customer reviews, website readiness, social presence and general local search visibility.'
  },
  {
    question: 'What does social media management include?',
    answer: 'Planned content can include before-and-after job posts, review spotlights, storm-season updates, seasonal posts and holiday graphics designed in Canva.'
  },
  {
    question: 'Do you automate review requests?',
    answer: 'A review workflow can request feedback after a completed job and help establish a consistent process for responding to new reviews.'
  },
  {
    question: 'Do you provide a monthly report?',
    answer: 'Yes. A monthly report summarizes work completed and the key items to monitor, without presenting unverified results as fixed outcomes.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative z-10 px-4 sm:px-6 py-20 max-w-4xl mx-auto">
      <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">COMMON QUESTIONS</p>
      <h2 className="font-syne text-[28px] sm:text-[38px] font-extrabold text-brand-text text-center mb-10">
        Frequently Asked Questions
      </h2>
      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <div key={faq.question} className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-surface overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              aria-expanded={openIndex === index}
              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="font-syne text-sm sm:text-base font-bold text-brand-text">{faq.question}</span>
              <ChevronDown className={`w-4 h-4 text-sky-custom shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`} />
            </button>
            {openIndex === index && (
              <p className="px-5 pb-5 text-sm text-muted leading-relaxed">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
