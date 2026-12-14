import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'wouter';
import { CustomCursor } from '@/components/CustomCursor';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { SEO } from '@/components/SEO';

type ServicePageConfig = {
  title: string;
  description: string;
  path: string;
  eyebrow: string;
  heading: string;
  intro: string;
  deliverables: string[];
  process: string[];
};

const serviceConfigs = {
  localSeo: {
    title: 'Local SEO for Small Businesses | Visibl Digital',
    description: 'Local SEO and Google Business Profile support for small businesses across Texas and the US.',
    path: '/services/local-seo',
    eyebrow: 'LOCAL SEO',
    heading: 'Local SEO and Google Business Profile Optimization',
    intro: 'Improve how your business appears in relevant local searches with accurate profile information, clearer service pages and a practical optimization roadmap.',
    deliverables: [
      'Google Business Profile category, hours, contact and service-area review',
      'Website service-page structure and local relevance improvements',
      'Local listing consistency review',
      'Photo and post planning tied to real work',
      'Prioritized recommendations and progress reporting'
    ],
    process: [
      'Review your current profile, website and local search signals.',
      'Confirm the services, locations and customer questions you need to address.',
      'Prioritize accurate profile, website and listing updates.',
      'Track completed work and report the next practical action.'
    ]
  },
  reviewManagement: {
    title: 'Review Management for Small Businesses | Visibl Digital',
    description: 'Ethical review request and response processes for small businesses across Texas and the US.',
    path: '/services/review-management',
    eyebrow: 'REVIEW MANAGEMENT',
    heading: 'Review Request and Reputation Management',
    intro: 'Create a consistent, ethical process for requesting honest feedback after completed work and responding to public reviews professionally.',
    deliverables: [
      'Review request timing and channel planning',
      'SMS and email request template setup',
      'Approved response guidance for positive and negative reviews',
      'Review monitoring routine',
      'Monthly review activity summary'
    ],
    process: [
      'Confirm an appropriate point after work is completed.',
      'Set up a simple, non-pressuring request workflow.',
      'Assign an owner for public review responses.',
      'Monitor activity and refine unclear process steps.'
    ]
  },
  socialMedia: {
    title: 'Social Media Management for Small Businesses | Visibl Digital',
    description: 'Social media planning, Canva graphics and monthly reporting for small businesses across Texas and the US.',
    path: '/services/social-media-management',
    eyebrow: 'SOCIAL MEDIA MANAGEMENT',
    heading: 'Social Media Management for Small Businesses',
    intro: 'Build a sustainable publishing system using real projects, approved customer information, seasonal topics and clear monthly reporting.',
    deliverables: [
      'Monthly or quarterly posting calendar',
      'Before-and-after and project post planning',
      'Review spotlight and customer story templates',
      'Seasonal and holiday Canva graphics',
      'Monthly report of completed work'
    ],
    process: [
      'Confirm platforms, goals and approval requirements.',
      'Build a calendar around real projects and seasonal topics.',
      'Collect approved photos and customer details.',
      'Draft, design, review and publish the approved content.'
    ]
  }
} satisfies Record<string, ServicePageConfig>;

function ServiceDetailPage({ config }: { config: ServicePageConfig }) {
  return (
    <>
      <SEO title={config.title} description={config.description} path={config.path} />
      <CustomCursor />
      <Nav />
      <main className="w-full pt-28 px-4 sm:px-6 max-w-6xl mx-auto">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/services">Services</Link> / {config.eyebrow}
        </nav>

        <section className="py-12 sm:py-16">
          <p className="text-xs font-semibold tracking-widest text-sky-custom mb-4">{config.eyebrow}</p>
          <h1 className="font-syne text-4xl sm:text-6xl font-extrabold text-brand-text leading-tight mb-6">
            {config.heading}
          </h1>
          <p className="text-lg text-muted max-w-3xl leading-relaxed">{config.intro}</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-16">
          <div className="premium-card rounded-2xl p-8">
            <h2 className="font-syne text-2xl text-brand-text mb-6">What is included</h2>
            <ul className="space-y-4">
              {config.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted">
                  <CheckCircle2 className="w-5 h-5 text-sky-custom shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="premium-card rounded-2xl p-8">
            <h2 className="font-syne text-2xl text-brand-text mb-6">How the process works</h2>
            <ol className="space-y-5">
              {config.process.map((item, index) => (
                <li key={item} className="flex gap-4 text-sm text-muted">
                  <span className="w-7 h-7 rounded-full bg-[rgba(56,189,248,0.12)] text-sky-custom font-bold flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <span className="pt-1">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="premium-card rounded-3xl p-8 sm:p-12 mb-16 text-center">
          <h2 className="font-syne text-3xl font-extrabold text-brand-text mb-4">Start with a free digital audit</h2>
          <p className="text-muted max-w-2xl mx-auto mb-8">
            Review your Google profile, reviews, website, social presence and local visibility.
          </p>
          <Link
            href="/audit"
            className="inline-flex items-center gap-2 h-12 px-7 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne font-bold text-sm"
          >
            Get your free audit <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function LocalSeoPage() {
  return <ServiceDetailPage config={serviceConfigs.localSeo} />;
}

export function ReviewManagementPage() {
  return <ServiceDetailPage config={serviceConfigs.reviewManagement} />;
}

export function SocialMediaManagementPage() {
  return <ServiceDetailPage config={serviceConfigs.socialMedia} />;
}
