import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { PHONE_DISPLAY, PHONE_TEL } from '@/config/contact';
import { BUSINESS_DESCRIPTION } from '@/config/entity';

export function Footer() {
  const handleNavClick = () => {
    window.dispatchEvent(new CustomEvent('close-audit-modal'));
  };

  return (
    <footer className="site-footer relative z-10 mt-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          <div className="md:col-span-1">
            <Link href="/" onClick={handleNavClick} className="flex items-center gap-1 mb-4">
              <span className="relative h-6 w-6 shrink-0 -translate-y-1">
                <img
                  src="/Icon-svg.svg"
                  alt=""
                  className="absolute left-1/2 top-1/2 h-8 w-8 max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
                />
              </span>
              <span className="font-syne text-[16px] font-extrabold tracking-tight-custom logo-text-grad">Visibl Digital</span>
            </Link>
            <p className="text-xs text-muted leading-relaxed pr-4">
              {BUSINESS_DESCRIPTION}
            </p>
          </div>

          <div>
            <h4 className="font-syne text-xs font-bold text-brand-text mb-4 uppercase tracking-widest">Services</h4>
            <ul className="space-y-2.5">
              <li><Link href="/services/local-seo" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Local SEO</Link></li>
              <li><Link href="/services/review-management" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Review Management</Link></li>
              <li><Link href="/services/social-media-management" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Social Media Management</Link></li>
              <li><Link href="/industries/roofing" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Roofing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-syne text-xs font-bold text-brand-text mb-4 uppercase tracking-widest">Company</h4>
            <ul className="space-y-2.5">
              <li><Link href="/" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Home</Link></li>
              <li><Link href="/services" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Services</Link></li>
              <li><Link href="/about" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">About</Link></li>
              <li><Link href="/industries" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Industries</Link></li>
              <li><Link href="/industries/clinics" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Clinics</Link></li>
              <li><Link href="/industries/products-services-smes" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Products &amp; Services SMEs</Link></li>
              <li><Link href="/contact" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-syne text-xs font-bold text-brand-text mb-4 uppercase tracking-widest">Get In Touch</h4>
            <ul className="space-y-2.5 mb-6">
              <li><a href="mailto:info@visibl.digital" className="text-xs text-muted hover:text-sky-custom transition-colors">info@visibl.digital</a></li>
              <li><a href={`tel:${PHONE_TEL}`} className="text-xs text-muted hover:text-sky-custom transition-colors">{PHONE_DISPLAY}</a></li>
            </ul>
            <Link
              href="/audit"
              className="theme-hover-text inline-flex items-center gap-1.5 text-xs font-semibold text-sky-custom transition-colors group cursor-pointer"
            >
              Free audit <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>

        <div className="border-t border-[rgba(255,255,255,0.06)] mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-muted">&copy; {new Date().getFullYear()} Visibl Digital. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-[11px] text-muted hover:text-brand-text">Terms</a>
            <a href="#" className="text-[11px] text-muted hover:text-brand-text">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
