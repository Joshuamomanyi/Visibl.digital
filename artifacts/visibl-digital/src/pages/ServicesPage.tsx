import React, { useState } from 'react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'wouter';
import { GoogleBusinessIcon, SeoCopyIcon, SocialMediaIcon } from '@/components/ServiceIcons';
import { SEO } from '@/components/SEO';

// Data for Interactive Strategic Core Hub (Screenshot 2 Match)
const coreHubBranches = [
  {
    id: 'seo',
    icon: <SeoCopyIcon className="w-6 h-6" />,
    label: 'SEO & Copy',
    title: 'Technical SEO Architecture & Dominance',
    desc: 'I review indexing concerns, Core Web Vitals information and the website structure that helps customers understand your services.',
    bullets: [
      'Deep automated map-pack indexing',
      'Multi-layered backlink acquisition pipelines',
      'Contextual schema injection protocols',
      'Structural taxonomy audits'
    ],
    outcomeBadge: 'ORGANIC OUTCOME',
    outcomeMetric: 'TODO-DATA',
    outcomeDesc: 'Outcome data must come from a verified project and an approved measurement period.'
  },
  {
    id: 'social',
    icon: <SocialMediaIcon className="w-6 h-6" />,
    label: 'Social Media',
    title: 'Systemic Audience Growth & Channel Curation',
    desc: 'I turn dormant or inconsistent social profiles into a practical publishing plan that uses real projects and approved customer information.',
    bullets: [
      'Cross-platform brand aesthetic synchronization',
      'Automated community interaction protocols',
      'High-velocity video content scripting',
      'Algorithmic reach optimization'
    ],
    outcomeBadge: 'ENGAGEMENT RETENTION',
    outcomeMetric: 'TODO-DATA',
    outcomeDesc: 'Outcome data must come from a verified project and an approved measurement period.'
  },
  {
    id: 'reputation',
    icon: <GoogleBusinessIcon className="w-6 h-6" />,
    label: 'Reputation',
    title: 'Automated Review Capture & Trust Engine',
    desc: 'I set up an ethical review-request and response process that is easy to monitor and respectful of customers.',
    bullets: [
      'Automated SMS & email review loops',
      'Google Business Profile verification optimization',
      'Sentiment monitoring & crisis interception',
      'Trust badge widget injection'
    ],
    outcomeBadge: 'REPUTATION METRIC',
    outcomeMetric: 'TODO-DATA',
    outcomeDesc: 'Outcome data must come from a verified project and an approved measurement period.'
  }
];

// Deep-Dive Core Services Data
const fullServicesList = [
  {
    id: 'social',
    title: 'Social Media Management',
    tag: 'BRAND CURATION',
    icon: <SocialMediaIcon className="w-6 h-6 text-sky-custom" />,
    overview: 'Dormant social channels can weaken public trust. I maintain active, consistent social presences across approved platforms.',
    deliverables: [
      'Comprehensive content strategy & calendar design',
      'Custom graphics, video reels, and platform copy',
      'Community engagement & comment response loops',
      'Monthly growth analytics & audience insights'
    ],
    keyMetric: 'TODO-DATA: verified profile activity and customer response outcomes'
  },
  {
    id: 'content',
    title: 'Content Production',
    tag: 'CREATIVE ENGINE',
    icon: null,
    overview: 'Generic imagery does not always explain a real business. I create practical visual assets and clear copy based on the work and information you approve.',
    deliverables: [
      'High-resolution visual asset creation & photo editing',
      'Short-form video content scripting & editing for Reels/TikTok',
      'Long-form thought leadership article writing',
      'Brand messaging guidelines & tone-of-voice alignment'
    ],
    keyMetric: 'TODO-DATA: verified content and customer-engagement outcomes'
  },
  {
    id: 'seo',
    title: 'Website SEO & Copywriting',
    tag: 'SEARCH DOMINANCE',
    icon: <SeoCopyIcon className="w-6 h-6 text-sky-custom" />,
    overview: 'A beautiful website is less useful if customers cannot understand or find it. I improve website structure, page clarity and relevant search information.',
    deliverables: [
      'On-page technical SEO & Core Web Vitals optimization',
      'Keyword research & competitor gap analysis',
      'High-intent sales copy rewrite for core service pages',
      'Generative AI search (SGE) schema markup injection'
    ],
    keyMetric: 'TODO-DATA: verified traffic, search and service-page outcomes'
  },
  {
    id: 'reputation',
    title: 'Google Business & Review Management',
    tag: 'LOCAL TRUST LAYER',
    icon: <GoogleBusinessIcon className="w-6 h-6 text-sky-custom" />,
    overview: 'Reviews help customers evaluate your business. I set up a consistent, ethical review request and response process.',
    deliverables: [
      'Google Business Profile full optimization & weekly posts',
      'Automated customer review request webhooks & workflows',
      'Negative review mitigation & professional response management',
      'Local map-pack rank monitoring & citation building'
    ],
    keyMetric: 'Dominant local Google Maps placement & steady review velocity'
  }
];

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState(0);

  const selectedBranch = coreHubBranches[activeTab];

  return (
    <>
      <SEO
        title="Online Presence Services | Visibl Digital"
        description="Local SEO, review management and social media for small businesses across Texas and the US."
        path="/services"
      />
      <CustomCursor />
      <Nav />
      <main className="w-full pt-28">

        {/* ── HERO SECTION ── */}
        <section className="relative z-10 px-4 sm:px-6 pt-12 pb-20 max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[rgba(56,189,248,0.24)] rounded-full text-[11px] sm:text-xs tracking-widest text-sky-custom bg-[rgba(56,189,248,0.06)] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-custom dot-pulse"></span>
            AGENCY ARCHITECTURE & EXECUTION
          </div>

          <h1 className="font-syne text-[36px] sm:text-[56px] md:text-[72px] font-extrabold leading-[1.05] tracking-tight-custom text-brand-text mb-6 max-w-4xl mx-auto">
            Practical Online Services for <br />
            <span className="grad-text">Small Businesses.</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-muted max-w-[720px] mx-auto leading-[1.65] mb-10">
            I improve local search, review and social presence information so customers can find, trust and contact your business.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/audit"
              className="inline-flex items-center gap-2 h-12 px-7 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne font-bold text-sm hover:shadow-[0_8px_24px_rgba(56,189,248,0.25)] transition-all cursor-pointer"
            >
              Get Free Audit Scan &rarr;
            </Link>
            <a
              href="mailto:info@visibl.digital?subject=Inquiry%3A%20Visibl%20Digital%20Services"
              data-sound="success"
              className="inline-flex items-center gap-2 h-12 px-7 border border-[rgba(255,255,255,0.12)] bg-surface text-brand-text hover:bg-surface-2 rounded-xl font-syne font-bold text-sm transition-all"
            >
              Book a Call
            </a>
          </div>
        </section>

        {/* ── INTERACTIVE STRATEGIC CORE HUB (Screenshot 2 Match) ── */}
        <section className="relative z-10 px-4 sm:px-6 py-20 max-w-6xl mx-auto border-t border-[rgba(255,255,255,0.06)]">
          <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">
            AGENCY ARCHITECTURE
          </p>
          <h2 className="font-syne text-[28px] sm:text-[38px] md:text-[46px] font-extrabold text-brand-text text-center tracking-tight-custom mb-3 leading-tight">
            Our Strategic Core Hub
          </h2>
          <p className="text-sm sm:text-base text-muted text-center max-w-[540px] mx-auto mb-10 leading-[1.6]">
            Toggle between our core agency branches to explore deep execution specifications designed for high growth.
          </p>

          {/* Tab Filter Switcher */}
          <div className="flex flex-wrap justify-center items-center gap-2 mb-12 bg-surface-2/80 p-2 rounded-2xl border border-[rgba(255,255,255,0.08)] max-w-xl mx-auto">
            {coreHubBranches.map((branch, index) => (
              <button
                key={branch.id}
                onClick={() => setActiveTab(index)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-syne text-xs sm:text-sm font-bold transition-all cursor-pointer ${activeTab === index
                    ? 'bg-surface border border-sky-custom/40 text-brand-text shadow-[0_0_20px_rgba(56,189,248,0.15)]'
                    : 'text-muted hover:text-brand-text hover:bg-surface/50'
                  }`}
              >
                <span className={`transition-colors ${activeTab === index ? 'text-sky-custom' : 'text-muted'}`}>
                  {branch.icon}
                </span>
                <span>{branch.label}</span>
              </button>
            ))}
          </div>

          {/* Active Tab Display Box */}
          <div className="premium-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-surface border border-[rgba(255,255,255,0.1)] shadow-2xl">
            {/* Left Column: Spec Detail */}
            <div className="lg:col-span-7">
              <h3 className="font-syne text-2xl sm:text-3xl font-extrabold text-brand-text mb-4 leading-snug">
                {selectedBranch.title}
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed mb-6">
                {selectedBranch.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedBranch.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-sky-custom mt-2 shrink-0"></span>
                    <span className="text-xs sm:text-sm text-brand-text font-medium leading-tight">
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Outcome Metric Box */}
            <div className="lg:col-span-5">
              <div className="bg-surface-2 border border-[rgba(255,255,255,0.12)] p-6 sm:p-8 rounded-2xl relative overflow-hidden">
                <div className="text-[10px] font-semibold text-sky-custom tracking-widest uppercase mb-4">
                  {selectedBranch.outcomeBadge}
                </div>
                <div className="font-syne text-4xl sm:text-5xl font-extrabold grad-text mb-3 tracking-tight">
                  {selectedBranch.outcomeMetric}
                </div>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {selectedBranch.outcomeDesc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── FULL SERVICES DEEP DIVE GRID ── */}
        <section id="services-grid" className="relative z-10 px-4 sm:px-6 py-20 max-w-6xl mx-auto border-t border-[rgba(255,255,255,0.06)]">
          <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">
            COMPLETE EXECUTION SUITE
          </p>
          <h2 className="font-syne text-[28px] sm:text-[36px] md:text-[44px] font-extrabold text-brand-text text-center tracking-tight-custom mb-16 leading-tight">
            Detailed Service Deliverables
          </h2>

          <div className="space-y-10">
            {fullServicesList.map((item) => (
              <div
                key={item.id}
                id={item.id}
                className="premium-card p-8 sm:p-10 rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-8 border border-[rgba(255,255,255,0.08)] bg-surface"
              >
                {/* Info Column */}
                <div className="md:col-span-6 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-sky-custom tracking-wider bg-[rgba(56,189,248,0.1)] border border-[rgba(56,189,248,0.22)] rounded-full px-3 py-1 inline-block mb-4">
                      {item.tag}
                    </span>
                    <div className="flex items-center gap-3 mb-4">
                      {item.icon && (
                        <div className="p-3 rounded-2xl bg-surface-2 border border-[rgba(255,255,255,0.08)]">
                          {item.icon}
                        </div>
                      )}
                      <h3 className="font-syne text-2xl font-bold text-brand-text">{item.title}</h3>
                    </div>
                    <p className="text-sm text-muted leading-relaxed mb-6">{item.overview}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-2/60 border border-[rgba(255,255,255,0.06)]">
                    <span className="text-[10px] font-semibold text-sky-custom block uppercase mb-1">Target Outcome</span>
                    <span className="text-xs text-brand-text font-medium">{item.keyMetric}</span>
                  </div>
                </div>

                {/* Deliverables Column */}
                <div className="md:col-span-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-[rgba(255,255,255,0.08)] pt-6 md:pt-0 md:pl-8">
                  <div>
                    <h4 className="font-syne text-xs font-bold text-brand-text uppercase tracking-widest mb-4">Key Deliverables Included</h4>
                    <ul className="space-y-3 mb-8">
                      {item.deliverables.map((del, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted">
                          <CheckCircle2 className="w-4 h-4 text-sky-custom shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/audit"
                    className="w-full py-3.5 px-6 rounded-xl bg-surface-2 hover:bg-surface-3 border border-[rgba(255,255,255,0.12)] text-brand-text font-syne text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <span>Request Audit For This Service</span>
                    <ArrowRight className="w-4 h-4 text-sky-custom" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CONTACT CTA BANNER ── */}
        <section className="relative z-10 px-4 sm:px-6 py-20 max-w-5xl mx-auto">
          <div className="premium-card p-10 sm:p-14 rounded-3xl text-center bg-gradient-to-br from-surface to-surface-2 border border-[rgba(56,189,248,0.2)] shadow-[0_0_40px_rgba(56,189,248,0.08)]">
            <h2 className="font-syne text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-text mb-4 leading-tight">
              Ready to Upgrade Your <span className="grad-text">Digital Presence?</span>
            </h2>
            <p className="text-sm sm:text-base text-muted max-w-xl mx-auto mb-8 leading-relaxed">
              Partner with Visibl Digital to build a predictable, automated customer acquisition framework for your business.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/audit"
                className="inline-flex items-center justify-center h-12 px-8 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne font-bold text-sm hover:shadow-[0_8px_24px_rgba(56,189,248,0.25)] transition-all cursor-pointer"
              >
                Request Free Audit &rarr;
              </Link>
              <a
                href="mailto:info@visibl.digital"
                data-sound="success"
                className="h-12 px-8 bg-surface-2 border border-[rgba(255,255,255,0.12)] text-brand-text rounded-xl font-syne font-bold text-sm hover:bg-surface-3 transition-all flex items-center"
              >
                Contact Team Direct
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
