import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { SEO } from '@/components/SEO';

export default function ClinicsPage() {
  return (
    <>
      <SEO
        title="Online Presence Support for Clinics | Visibl Digital"
        description="Practical local SEO, review management and social media support for clinics, with a focus on accurate information and patient privacy."
        path="/industries/clinics"
        image="https://visibl.digital/og/clinics.svg"
      />
      <CustomCursor />
      <Nav />
      <main className="w-full pt-28 px-4 sm:px-6 max-w-5xl mx-auto">
        <nav className="breadcrumb mb-6"><a href="/">Home</a> / <a href="/industries">Industries</a> / Clinics</nav>
        <p className="text-xs font-semibold tracking-widest text-sky-custom mb-4 uppercase">CLINIC ONLINE PRESENCE</p>
        <h1 className="font-syne text-4xl sm:text-6xl font-extrabold text-brand-text mb-6">Make clinic information clear, accurate and easy to find.</h1>
        <p className="text-lg text-muted leading-relaxed mb-8">
          I help dental, physiotherapy, chiropractic and other clinics keep their public service information consistent across search, reviews and social media. This is marketing support, not medical or legal advice, and it does not promise patient outcomes.
        </p>
        <section className="premium-card rounded-2xl p-8 mb-8">
          <h2 className="font-syne text-2xl text-brand-text mb-4">A careful foundation for clinic visibility</h2>
          <ul className="text-muted space-y-2">
            <li>Keep clinic identity, services and contact details accurate.</li>
            <li>Handle review responses with privacy and HIPAA awareness.</li>
            <li>Do not publish patient testimonials or outcome claims.</li>
            <li>Confirm state advertising and review rules before publication.</li>
          </ul>
        </section>
        <section className="space-y-4 text-muted mb-10">
          <h2 className="font-syne text-3xl text-brand-text">What should clinic information explain?</h2>
          <p>Describe the services offered, practice location, practitioner information and approved contact process in plain language. Keep details consistent across the website and business profiles, and confirm any regulated information with the clinic before it is published.</p>
          <h2 className="font-syne text-3xl text-brand-text">How can clinics approach reviews and social media?</h2>
          <p>Use an ethical review request process and avoid collecting or repeating protected health information in a public response. Do not publish patient stories, testimonials or health claims without appropriate documented permissions and review. Clinic staff should confirm applicable privacy, platform and advertising requirements before publishing.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
