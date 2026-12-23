import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { SEO } from '@/components/SEO';
import { PHONE_DISPLAY, PHONE_TEL } from '@/config/contact';

export default function ContactPage() {
  return (
    <>
      <SEO title="Contact Visibl Digital" description="Contact Visibl Digital about local SEO, reviews or social media for small businesses across Texas and the US." path="/contact" />
      <CustomCursor />
      <Nav />
      <main className="w-full pt-28 px-4 sm:px-6 max-w-4xl mx-auto">
        <nav className="breadcrumb mb-6"><a href="/">Home</a> / Contact</nav>
        <h1 className="font-syne text-4xl sm:text-6xl font-extrabold text-brand-text mb-6">Contact Visibl Digital</h1>
        <p className="text-muted text-lg mb-10">Ask about local SEO, review management or social media support for your small or medium-sized business. I serve businesses across Texas and the US.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a href="mailto:info@visibl.digital" className="premium-card rounded-2xl p-6"><strong className="block text-brand-text mb-2">Email</strong><span className="text-sky-custom">info@visibl.digital</span></a>
          <a href={`tel:${PHONE_TEL}`} className="premium-card rounded-2xl p-6"><strong className="block text-brand-text mb-2">Phone</strong><span className="text-sky-custom">{PHONE_DISPLAY}</span></a>
          <a href="/audit" className="premium-card rounded-2xl p-6"><strong className="block text-brand-text mb-2">Free audit</strong><span className="text-sky-custom">Request an audit</span></a>
        </div>
      </main>
      <Footer />
    </>
  );
}
