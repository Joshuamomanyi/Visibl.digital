import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { SEO } from '@/components/SEO';
import { OnlinePresenceScan } from '@/components/OnlinePresenceScan';
import { PHONE_DISPLAY, PHONE_TEL } from '@/config/contact';
import { Link } from 'wouter';

export default function RoofingPage() {
  return (
    <>
      <SEO
        title="Roofing Online Presence in Texas | Visibl Digital"
        description="Improve Google, reviews and social media for roofing companies across Texas. Request a free digital audit."
        path="/industries/roofing"
        image="https://visibl.digital/og/roofing.svg"
      />
      <CustomCursor />
      <Nav />
      <main className="w-full pt-28">
        <section className="relative z-10 px-4 sm:px-6 pt-12 pb-20 max-w-6xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest text-sky-custom mb-4 uppercase">TEXAS ROOFING DIGITAL GROWTH</p>
          <h1 className="font-syne text-[38px] sm:text-[58px] md:text-[72px] font-extrabold leading-[1.05] text-brand-text mb-6">
            Help roofers turn Google searches into <span className="grad-text">customer conversations.</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-muted max-w-[720px] mx-auto leading-relaxed mb-10">
            I help roofing companies organize their Google presence, customer reviews and social media across Texas.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/audit" className="h-12 px-8 inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-sky-custom to-violet-custom text-white font-syne font-bold text-sm">
              Get Your Free Digital Audit
            </Link>
            <a href={`tel:${PHONE_TEL}`} className="h-12 px-8 inline-flex items-center justify-center rounded-xl border border-[rgba(255,255,255,0.12)] bg-surface text-brand-text font-syne font-bold text-sm">
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </section>

        <section className="relative z-10 px-4 sm:px-6 py-20 max-w-6xl mx-auto">
          <div className="premium-card rounded-3xl p-8 sm:p-12 border border-[rgba(255,255,255,0.08)]">
            <p className="text-xs font-semibold tracking-widest text-sky-custom mb-3 uppercase">ROOFING GROWTH CHALLENGES</p>
            <h2 className="font-syne text-[28px] sm:text-[38px] font-extrabold text-brand-text mb-6">
              Make your business easier to find and easier to trust.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm sm:text-base text-muted leading-relaxed">
              <p>Roofing customers often compare Google results, recent reviews and local profile details before requesting an inspection.</p>
              <p>Storm activity can create urgent demand, while slower seasons require consistent visibility, response workflows and useful job updates.</p>
            </div>
          </div>
        </section>

        <section className="relative z-10 px-4 sm:px-6 py-20 max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">ROOFING SERVICES</p>
          <h2 className="font-syne text-[28px] sm:text-[38px] font-extrabold text-brand-text text-center mb-10">
            Three focused visibility services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="premium-card rounded-2xl p-8 border border-[rgba(255,255,255,0.08)]">
              <h3 className="font-syne text-xl font-bold text-brand-text mb-3">Local SEO & Google Profile</h3>
              <p className="text-sm text-muted leading-relaxed">Optimize roofing services, service areas, categories and profile information for relevant Texas searches.</p>
            </article>
            <article className="premium-card rounded-2xl p-8 border border-[rgba(255,255,255,0.08)]">
              <h3 className="font-syne text-xl font-bold text-brand-text mb-3">Review Automation</h3>
              <p className="text-sm text-muted leading-relaxed">Request and respond to reviews with a consistent process that supports customer trust and reputation management.</p>
            </article>
            <article className="premium-card rounded-2xl p-8 border border-[rgba(255,255,255,0.08)]">
              <h3 className="font-syne text-xl font-bold text-brand-text mb-3">Roofing Social Media</h3>
              <p className="text-sm text-muted leading-relaxed">Post before-and-after jobs, review spotlights, storm-season content, seasonal updates and holiday graphics designed in Canva.</p>
            </article>
          </div>
        </section>

        <section className="px-4 sm:px-6 max-w-5xl mx-auto pb-10">
          {/* TODO: add real roofing case study with verified results */}
        </section>

        <OnlinePresenceScan />
      </main>
      <Footer />
    </>
  );
}
