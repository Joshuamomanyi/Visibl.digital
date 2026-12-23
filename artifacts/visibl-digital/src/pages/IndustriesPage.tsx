import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { SEO } from '@/components/SEO';
import { Link } from 'wouter';

export default function IndustriesPage() {
  return (
    <>
      <SEO title="SME and Service-Based Business Online Presence | Visibl Digital" description="Online presence support for SMEs, service-based businesses and roofing companies across Texas and the US." path="/industries" />
      <CustomCursor />
      <Nav />
      <main className="w-full pt-28 px-4 sm:px-6 max-w-6xl mx-auto">
        <nav className="breadcrumb"><Link href="/">Home</Link> / Industries</nav>
        <p className="text-xs font-semibold tracking-widest text-sky-custom mb-4 uppercase">Industries & practices</p>
        <h1 className="font-syne text-4xl sm:text-6xl font-extrabold text-brand-text mb-6">Strong online presence starts with the business behind it</h1>
        <p className="text-muted text-lg max-w-3xl mb-12">I believe small and medium-sized businesses deserve an online presence that reflects the care, skill and trust they bring to their customers. Every plan starts with the real business, then adapts to the way it serves people.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="premium-card rounded-2xl p-8">
            <p className="text-xs font-semibold tracking-widest text-sky-custom mb-3 uppercase">01 · Roofing</p>
            <h2 className="font-syne text-2xl text-brand-text mb-3">A focused online presence for roofing companies</h2>
            <p className="text-muted mb-6">Help roofing companies make their services, service areas, reviews and real project work easier for Texas homeowners to understand.</p>
            <Link href="/industries/roofing" className="text-sky-custom font-bold">Explore roofing</Link>
          </article>

          <article className="premium-card rounded-2xl p-8">
            <p className="text-xs font-semibold tracking-widest text-sky-custom mb-3 uppercase">02 · Clinics</p>
            <h2 className="font-syne text-2xl text-brand-text mb-3">Clear, privacy-aware information for clinics</h2>
            <p className="text-muted mb-6">Help clinics explain their services and contact process while handling reviews and public content with care.</p>
            <Link href="/industries/clinics" className="text-sky-custom font-bold">Explore clinic support</Link>
          </article>

          <article className="premium-card rounded-2xl p-8 md:col-span-2">
            <p className="text-xs font-semibold tracking-widest text-sky-custom mb-3 uppercase">03 · Products &amp; Services SMEs</p>
            <h2 className="font-syne text-2xl text-brand-text mb-3">Built for a wide range of products and services</h2>
            <p className="text-muted mb-6">From construction and real estate to manufacturers, factories, cleaning businesses and transportation fleets, make it easier for customers to understand what you offer.</p>
            <Link href="/industries/products-services-smes" className="text-sky-custom font-bold">Explore Products &amp; Services SMEs</Link>
          </article>
        </div>

        <section className="premium-card rounded-3xl p-8 sm:p-12 my-16 text-center">
          <h2 className="font-syne text-3xl text-brand-text mb-4">Not sure which path fits your business?</h2>
          <p className="text-muted max-w-2xl mx-auto mb-8">Start with a free audit. I will review the public information customers use to find and evaluate your business, then explain the clearest next step.</p>
          <Link href="/audit" className="inline-flex h-12 items-center px-7 rounded-xl bg-gradient-to-br from-sky-custom to-violet-custom text-white font-syne font-bold text-sm">Get a free digital audit</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
