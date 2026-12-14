import React, { useState, useEffect } from 'react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { ArrowRight, BookOpen, Clock, Tag, X, CheckCircle2, ArrowLeft, Send } from 'lucide-react';
import { Link } from 'wouter';

export interface Article {
  id: string;
  tag: string;
  category: 'SEO Architecture' | 'Reputation' | 'Growth Marketing' | 'Lead Retention';
  title: string;
  readTime: string;
  desc: string;
  serviceLink: string;
  serviceName: string;
  fullContent: {
    intro: string;
    section1Title: string;
    section1Content: string;
    section2Title: string;
    section2Content: string;
    keyTakeaways: string[];
  };
}

const articlesData: Article[] = [
  {
    id: 'broken-social-links',
    tag: 'LEAD RETENTION',
    category: 'Lead Retention',
    title: 'The Hidden Cost of Broken Social Links: Why SMEs Lose 20%+ of Warm Leads',
    readTime: '5 min read',
    desc: 'Broken profile pathways drop structural user trust loops. Learn how mismatched layouts break cross-channel pipeline efficiency maps.',
    serviceLink: '/services#social',
    serviceName: 'Social Media Management',
    fullContent: {
      intro: 'When a potential buyer clicks from your Instagram bio or Facebook page to your website and encounters a broken URL, broken landing page, or slow layout, over 80% never return.',
      section1Title: '1. The Trust Drop-off Pipeline',
      section1Content: 'Cross-platform traffic expects zero friction. Modern consumers treat broken profile links as a signal of an inactive or unorganized business. Aligning your profile URLs with dedicated, fast-loading landing pages preserves lead momentum.',
      section2Title: '2. Fixing the Social Multi-Touch Attribution Loop',
      section2Content: 'By establishing unified URL tracking and automated link verification, SMEs eliminate silent revenue leaks and ensure every post converts maximum warm intent.',
      keyTakeaways: [
        'Audit all profile links monthly across Instagram, TikTok, and Google.',
        'Use custom bio landing pages instead of unverified aggregator links.',
        'Implement UTM parameter tracking to measure exact social lead conversions.'
      ]
    }
  },
  {
    id: 'google-review-loop',
    tag: 'REPUTATION LAYER',
    category: 'Reputation',
    title: 'How to Structure an Automated Google Review Loop That Actually Works',
    readTime: '8 min read',
    desc: 'Discover the event webhook triggers that automatically gather verified high-intent local customer feedback profiles smoothly.',
    serviceLink: '/services#reputation',
    serviceName: 'Google Business & Review Management',
    fullContent: {
      intro: 'Relying on manual requests for Google reviews results in stagnant ratings. High-performing local SMEs automate review acquisition at the exact moment of peak customer satisfaction.',
      section1Title: '1. Timing Webhooks for Peak Satisfaction',
      section1Content: 'Sending a review request within 15 minutes of service completion increases opt-in rates by over 340%. Automated webhook integration triggers SMS and email prompts seamlessly without staff effort.',
      section2Title: '2. Sentiment Filtering & Google Map-Pack Impact',
      section2Content: 'Consistent 5-star review velocity is the #1 ranking factor for Google Maps local 3-pack placement in competitive markets.',
      keyTakeaways: [
        'Automate review triggers directly from POS or CRM webhooks.',
        'Always respond to reviews within 24 hours to signal active management.',
        'Embed Google review widgets directly on service pages to boost conversions.'
      ]
    }
  },
  {
    id: 'sge-ai-search-2026',
    tag: 'SEARCH FORECASTING',
    category: 'SEO Architecture',
    title: 'SGE & AI Search: How to Ensure Your Business Stays Searchable in 2026',
    readTime: '12 min read',
    desc: 'As classic layouts shift toward generative answers, ensure your technical entity map references stay verified in structural databases.',
    serviceLink: '/services#seo',
    serviceName: 'Website SEO & Copywriting',
    fullContent: {
      intro: 'Search engines no longer just list blue links; AI engines synthesize direct answers from structured, verified business entity databases.',
      section1Title: '1. Structuring Schema for AI Entity Recognition',
      section1Content: 'To appear in ChatGPT, Perplexity, and Google SGE summaries, your website must inject precise JSON-LD Schema markup detailing your business, services, pricing, and geo-location.',
      section2Title: '2. Contextual Topic Clusters over Keyword Stuffing',
      section2Content: 'AI answer engines favor authoritative, deeply connected topic clusters over isolated keywords. Building technical entity matrices keeps your brand indexed at the top.',
      keyTakeaways: [
        'Inject full Organization, LocalBusiness, and Service JSON-LD schema.',
        'Publish comprehensive FAQ sections formatted for direct AI extraction.',
        'Maintain consistent NAP (Name, Address, Phone) data across all web entity nodes.'
      ]
    }
  },
  {
    id: 'local-map-pack-domination',
    tag: 'SEO ARCHITECTURE',
    category: 'SEO Architecture',
    title: 'Local Map-Pack Domination: Technical Entity Verification Protocol',
    readTime: '7 min read',
    desc: 'A breakdown of local geo-tagging, schema markup, and Google Business profile authority signals for top 3 rankings.',
    serviceLink: '/services#reputation',
    serviceName: 'Google Business & Review Management',
    fullContent: {
      intro: 'The local Google 3-Pack captures over 60% of all local transaction intent clicks. Securing your spot requires systematic entity verification.',
      section1Title: '1. Geo-Targeted Citation Consistency',
      section1Content: 'Discrepancies in address formats or phone numbers confuse search algorithms and drop map rankings. Systemic citation scrubbing restores local search trust.',
      section2Title: '2. Localized Content & Geo-Tagged Assets',
      section2Content: 'Publishing weekly Google Business updates with geotagged images and hyper-local keywords signals continuous active operations in your target area.',
      keyTakeaways: [
        'Audit name, address, and phone consistency across 50+ local directories.',
        'Upload authentic, geotagged service photos directly to Google Business.',
        'Optimize business categories to cover primary and secondary services.'
      ]
    }
  },
  {
    id: 'cold-visitors-retained-community',
    tag: 'GROWTH MARKETING',
    category: 'Growth Marketing',
    title: 'Converting Cold Visitors into Retained Community Members',
    readTime: '6 min read',
    desc: 'How to design high-friction lead capture systems that feel natural and yield higher opt-in conversion rates.',
    serviceLink: '/services#content',
    serviceName: 'Content Production',
    fullContent: {
      intro: 'Driving traffic without a retention framework wastes marketing dollars. Learn how high-growth brands turn first-time visitors into long-term subscribers.',
      section1Title: '1. Value-First Lead Magnets',
      section1Content: 'Generic "Subscribe to Newsletter" forms fail. Offering immediate value—like free audit reports or instant tool scans—increases opt-in rates significantly.',
      section2Title: '2. Multi-Touch Automated Nurture Sequences',
      section2Content: 'Once a visitor opts in, an automated 3-part welcome email sequence builds trust, introduces your core services, and invites them to book a call.',
      keyTakeaways: [
        'Replace plain signup forms with high-value interactive tools.',
        'Keep lead capture forms short (3-4 fields max).',
        'Send an immediate welcome email with clear next steps.'
      ]
    }
  },
  {
    id: 'core-web-vitals-conversion',
    tag: 'SEO ARCHITECTURE',
    category: 'SEO Architecture',
    title: 'Core Web Vitals & Page Speed: The Invisible Conversion Killer',
    readTime: '9 min read',
    desc: 'Why page speed directly impacts Google rankings and user bounce rates, and how to optimize assets for sub-second loads.',
    serviceLink: '/services#seo',
    serviceName: 'Website SEO & Copywriting',
    fullContent: {
      intro: 'Every additional second a website takes to load decreases conversions by 7%. Page speed is both a direct Google ranking factor and a critical user experience metric.',
      section1Title: '1. Minimizing Largest Contentful Paint (LCP)',
      section1Content: 'Optimizing heavy images, eliminating render-blocking scripts, and utilizing modern CSS frameworks like Tailwind dramatically reduces LCP under 1.5 seconds.',
      section2Title: '2. Eliminating Cumulative Layout Shift (CLS)',
      section2Content: 'Layout shifts frustrate mobile visitors. Reserving exact dimensions for images and media embeds ensures stable, smooth browsing.',
      keyTakeaways: [
        'Compress all web images to WebP format.',
        'Defer non-essential JavaScript scripts until after initial page paint.',
        'Use standard system/Google fonts with display swap enabled.'
      ]
    }
  }
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All Topics');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribedSuccess, setSubscribedSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const openAuditModal = () => {
    window.dispatchEvent(new CustomEvent('open-audit-modal'));
  };

  const filteredArticles = activeCategory === 'All Topics'
    ? articlesData
    : articlesData.filter((art) => art.category === activeCategory);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribedSuccess(true);
    setNewsletterEmail('');
  };

  return (
    <>
      <CustomCursor />
      <Nav />
      <main className="w-full pt-28">

        {/* ── HERO SECTION (Screenshot 1 Match) ── */}
        <section className="relative z-10 px-4 sm:px-6 pt-12 pb-16 max-w-6xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">
            KNOWLEDGE ARCHIVE
          </p>

          <h1 className="font-syne text-[38px] sm:text-[60px] md:text-[84px] font-extrabold leading-[1.02] tracking-tight-custom text-brand-text mb-6">
            Insights from the <br className="hidden sm:block" />
            <span className="grad-text">Frontier</span>
          </h1>

          <p className="text-sm sm:text-base text-muted text-center max-w-[560px] mx-auto mb-10 leading-[1.65]">
            Architectural technical deep-dives focused on modern conversion engineering, local algorithm updates, and agency methodologies.
          </p>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-2 mb-12 bg-surface-2/80 p-2 rounded-2xl border border-[rgba(255,255,255,0.08)] max-w-2xl mx-auto">
            {['All Topics', 'SEO Architecture', 'Reputation', 'Growth Marketing', 'Lead Retention'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl font-syne text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-surface border border-sky-custom/40 text-brand-text shadow-[0_0_16px_rgba(56,189,248,0.15)]'
                    : 'text-muted hover:text-brand-text hover:bg-surface/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* ── FEATURED FLAGSHIP ARTICLE ── */}
        {activeCategory === 'All Topics' && (
          <section className="relative z-10 px-4 sm:px-6 mb-16 max-w-6xl mx-auto">
            <div className="premium-card p-8 sm:p-12 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 border border-[rgba(56,189,248,0.25)] bg-gradient-to-br from-surface to-surface-2">
              <div className="lg:col-span-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] font-semibold text-sky-custom tracking-wider bg-[rgba(56,189,248,0.15)] border border-[rgba(56,189,248,0.3)] rounded-full px-3 py-1 inline-block">
                      FEATURED ANALYSIS
                    </span>
                    <span className="text-xs text-muted flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-sky-custom" /> 12 min read
                    </span>
                  </div>

                  <h2 className="font-syne text-2xl sm:text-4xl font-extrabold text-brand-text mb-4 leading-tight">
                    SGE & AI Search: How to Ensure Your Business Stays Searchable in 2026
                  </h2>

                  <p className="text-sm sm:text-base text-muted leading-relaxed mb-6">
                    As classic layouts shift toward generative answers, ensure your technical entity map references stay verified in structural databases. Learn the exact schema injection protocols required for ChatGPT and Google SGE.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => setSelectedArticle(articlesData[2])}
                    className="inline-flex items-center gap-2 h-11 px-6 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne font-bold text-xs sm:text-sm hover:shadow-[0_4px_20px_rgba(56,189,248,0.25)] transition-all cursor-pointer"
                  >
                    <span>Read Flagship Analysis</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <Link
                    href="/services#seo"
                    className="text-xs text-sky-custom font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    <span>Related Service: Website SEO & Copy &rarr;</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 flex items-center justify-center p-6 rounded-2xl bg-surface-3/40 border border-[rgba(255,255,255,0.06)] text-center">
                <div>
                  <BookOpen className="w-12 h-12 text-sky-custom mx-auto mb-3 opacity-80" />
                  <span className="font-syne text-xs font-bold text-brand-text block mb-1">TECHNICAL ENTITY BLUEPRINT</span>
                  <p className="text-[11px] text-muted leading-relaxed">
                    Designed for business owners aiming to capture AI-synthesized search demand in 2026.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── ARTICLES GRID ── */}
        <section className="relative z-10 px-4 sm:px-6 py-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="premium-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between bg-surface border border-[rgba(255,255,255,0.08)] group hover:border-[rgba(56,189,248,0.3)] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-semibold text-sky-custom tracking-wider bg-[rgba(56,189,248,0.1)] border border-[rgba(56,189,248,0.22)] rounded-full px-2.5 py-0.5 inline-block">
                      {article.tag}
                    </span>
                    <span className="text-[11px] text-muted flex items-center gap-1">
                      <Clock className="w-3 h-3 text-sky-custom" /> {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-syne text-lg font-bold text-brand-text mb-3 leading-snug group-hover:text-sky-custom transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-xs text-muted leading-relaxed mb-6">
                    {article.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between mt-auto">
                  <button
                    onClick={() => setSelectedArticle(article)}
                    className="text-xs text-sky-custom font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <span>Read article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <Link
                    href={article.serviceLink}
                    className="text-[10px] text-muted hover:text-brand-text transition-colors"
                  >
                    {article.serviceName} &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── NEWSLETTER & AUDIT OPT-IN BANNER ── */}
        <section className="relative z-10 px-4 sm:px-6 py-20 max-w-5xl mx-auto">
          <div className="premium-card p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-surface to-surface-2 border border-[rgba(255,255,255,0.12)]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7">
                <span className="text-[10px] font-semibold text-sky-custom tracking-widest uppercase mb-2 block">
                  INSIGHTS DIRECT TO YOUR INBOX
                </span>
                <h3 className="font-syne text-2xl sm:text-3xl font-extrabold text-brand-text mb-3 leading-tight">
                  Get Technical Growth Analyses Weekly
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  Join 1,200+ SME owners receiving actionable conversion blueprints, local algorithm updates, and agency methodologies.
                </p>
              </div>

              <div className="md:col-span-5">
                {subscribedSuccess ? (
                  <div className="bg-green-custom/10 border border-green-custom/30 p-4 rounded-xl text-center">
                    <CheckCircle2 className="w-6 h-6 text-green-custom mx-auto mb-2" />
                    <span className="font-syne text-xs font-bold text-brand-text block">Subscribed Successfully!</span>
                    <span className="text-[11px] text-muted">Watch your inbox for our latest technical analysis.</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2.5">
                    <input
                      type="email"
                      placeholder="enter your email address"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      required
                      className="w-full bg-surface-2 border border-[rgba(255,255,255,0.12)] text-brand-text text-xs sm:text-sm px-4 h-11 rounded-xl outline-none focus:border-sky-custom transition-colors"
                    />
                    <button
                      type="submit"
                      className="w-full h-11 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne text-xs font-bold flex items-center justify-center gap-2 hover:shadow-[0_4px_20px_rgba(56,189,248,0.25)] transition-all cursor-pointer"
                    >
                      <span>Subscribe to Analysis</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ── ARTICLE MODAL READER ── */}
      {selectedArticle && (
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 overflow-y-auto">
          {/* Blur Backdrop */}
          <div
            className="fixed inset-0 bg-[rgba(10,10,15,0.8)] backdrop-blur-[14px]"
            onClick={() => setSelectedArticle(null)}
          />

          {/* Reader Card */}
          <div className="relative z-[100001] w-full max-w-2xl bg-surface border border-[rgba(255,255,255,0.12)] rounded-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in duration-300">
            <div className="p-6 sm:p-10 max-h-[85vh] overflow-y-auto">
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.08)] pb-4 mb-6">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-brand-text transition-colors py-1.5 px-3 rounded-lg bg-surface-2 border border-[rgba(255,255,255,0.08)] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-sky-custom" />
                  <span className="font-syne font-semibold">← Back to Articles</span>
                </button>

                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-muted hover:text-brand-text transition-colors p-1 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tag & Title */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-semibold text-sky-custom tracking-wider bg-[rgba(56,189,248,0.1)] border border-[rgba(56,189,248,0.22)] rounded-full px-2.5 py-0.5 inline-block">
                    {selectedArticle.tag}
                  </span>
                  <span className="text-xs text-muted flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-sky-custom" /> {selectedArticle.readTime}
                  </span>
                </div>

                <h2 className="font-syne text-2xl sm:text-3xl font-extrabold text-brand-text mb-4 leading-snug">
                  {selectedArticle.title}
                </h2>

                <p className="text-sm text-brand-text/90 italic bg-surface-2/60 p-4 rounded-xl border border-[rgba(255,255,255,0.06)] leading-relaxed">
                  "{selectedArticle.fullContent.intro}"
                </p>
              </div>

              {/* Article Content */}
              <div className="space-y-6 text-xs sm:text-sm text-muted leading-relaxed mb-8">
                <div>
                  <h3 className="font-syne text-lg font-bold text-brand-text mb-2">
                    {selectedArticle.fullContent.section1Title}
                  </h3>
                  <p>{selectedArticle.fullContent.section1Content}</p>
                </div>

                <div>
                  <h3 className="font-syne text-lg font-bold text-brand-text mb-2">
                    {selectedArticle.fullContent.section2Title}
                  </h3>
                  <p>{selectedArticle.fullContent.section2Content}</p>
                </div>

                {/* Key Takeaways */}
                <div className="bg-surface-2 p-5 rounded-2xl border border-[rgba(56,189,248,0.2)]">
                  <h4 className="font-syne text-xs font-bold text-sky-custom uppercase tracking-widest mb-3">
                    Key Implementation Takeaways
                  </h4>
                  <ul className="space-y-2">
                    {selectedArticle.fullContent.keyTakeaways.map((takeaway, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-brand-text">
                        <CheckCircle2 className="w-4 h-4 text-sky-custom shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer CTA & Service Link */}
              <div className="pt-6 border-t border-[rgba(255,255,255,0.08)] flex flex-col sm:flex-row justify-between items-center gap-4">
                <Link
                  href={selectedArticle.serviceLink}
                  onClick={() => setSelectedArticle(null)}
                  className="text-xs text-sky-custom font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore Service: {selectedArticle.serviceName} &rarr;</span>
                </Link>

                <button
                  onClick={() => {
                    setSelectedArticle(null);
                    openAuditModal();
                  }}
                  className="w-full sm:w-auto h-10 px-5 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne font-bold text-xs hover:shadow-[0_4px_20px_rgba(56,189,248,0.25)] transition-all cursor-pointer"
                >
                  Get Free Audit Scan
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
