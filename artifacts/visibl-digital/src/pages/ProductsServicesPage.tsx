import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'wouter';
import { CustomCursor } from '@/components/CustomCursor';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { SEO } from '@/components/SEO';

const businessTypes = [
  {
    title: 'Construction & real estate',
    description:
      'Make project types, property expertise, service areas and the next step clear for people comparing contractors, agents and property businesses.',
  },
  {
    title: 'Manufacturers, factories & product lines',
    description:
      'Organize product and capability information so buyers can understand what is made, who it serves and how to ask about availability or distribution.',
  },
  {
    title: 'Residential & commercial cleaning',
    description:
      'Present cleaning services, property types, recurring options and coverage areas accurately for homes, offices and facilities.',
  },
  {
    title: 'Transportation & fleet services',
    description:
      'Clarify fleet, transport and delivery services, the areas served and the right route for customers or business partners to get in touch.',
  },
];

const visibilityWork = [
  'Local SEO and Google Business Profile information',
  'Clear service, product and location pages',
  'An ethical review request and response process',
  'Social content based on real products, projects and approved business details',
];

export default function ProductsServicesPage() {
  return (
    <>
      <SEO
        title="Products & Services SMEs | Visibl Digital"
        description="Local SEO, reviews and social media support for construction, real estate, manufacturers, cleaning companies, transportation fleets and other product and service SMEs."
        path="/industries/products-services-smes"
      />
      <CustomCursor />
      <Nav />
      <main className="w-full pt-28 px-4 sm:px-6 max-w-6xl mx-auto">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/industries">Industries</Link> / Products &amp; Services SMEs
        </nav>

        <section className="py-12 sm:py-16">
          <p className="text-xs font-semibold tracking-widest text-sky-custom mb-4 uppercase">
            PRODUCTS &amp; SERVICES SMEs
          </p>
          <h1 className="font-syne text-4xl sm:text-6xl font-extrabold text-brand-text leading-tight mb-6">
            Make complex products and services easier to understand.
          </h1>
          <p className="text-lg text-muted max-w-3xl leading-relaxed">
            Different businesses need different information online. I help product and service SMEs
            explain what they offer, where they work, who they serve and how a customer or buyer can
            take the next step.
          </p>
        </section>

        <section className="pb-16" aria-labelledby="business-types-heading">
          <h2 id="business-types-heading" className="font-syne text-3xl text-brand-text mb-6">
            Businesses this support can fit
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {businessTypes.map((business) => (
              <article key={business.title} className="premium-card rounded-2xl p-7">
                <h3 className="font-syne text-xl font-bold text-brand-text mb-3">{business.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{business.description}</p>
              </article>
            ))}
          </div>
          <p className="text-sm text-muted mt-6">
            This can also include other local manufacturers, facilities, trades and business
            services. The plan is shaped around the actual products, locations and customer journey.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-16">
          <div className="premium-card rounded-2xl p-8">
            <h2 className="font-syne text-2xl text-brand-text mb-5">A practical visibility foundation</h2>
            <ul className="space-y-4">
              {visibilityWork.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted">
                  <CheckCircle2 className="w-5 h-5 text-sky-custom shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="premium-card rounded-2xl p-8">
            <h2 className="font-syne text-2xl text-brand-text mb-5">Keep the details consistent</h2>
            <p className="text-sm text-muted leading-relaxed">
              A construction company may need to distinguish its project types and service areas.
              A manufacturer may need to explain product lines and buyer inquiries. A cleaning or
              transportation business may need clear coverage and scheduling details. Each page
              should use verified information rather than generic claims or assumed results.
            </p>
          </div>
        </section>

        <section className="premium-card rounded-3xl p-8 sm:p-12 mb-16 text-center">
          <h2 className="font-syne text-3xl font-extrabold text-brand-text mb-4">
            Start with the information your customers need.
          </h2>
          <p className="text-muted max-w-2xl mx-auto mb-8">
            Request a free audit to review your public business information, service or product
            pages, reviews and social presence.
          </p>
          <Link
            href="/audit"
            className="inline-flex items-center justify-center gap-2 h-12 px-7 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne font-bold text-sm"
          >
            Request a free audit <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
