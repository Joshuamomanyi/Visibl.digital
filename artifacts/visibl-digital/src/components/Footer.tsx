import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

export function Footer() {
  const handleNavClick = () => {
    window.dispatchEvent(new CustomEvent('close-audit-modal'));
  };

  return (
    <footer className="relative z-10 border-t border-[rgba(255,255,255,0.06)] bg-surface-3 mt-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          <div className="md:col-span-1">
            <Link href="/" onClick={handleNavClick} className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-sky-custom to-violet-custom flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 12h22M12 2v20" /></svg>
              </div>
              <span className="font-syne text-[16px] font-extrabold tracking-tight-custom logo-text-grad">Visibl Digital</span>
            </Link>
            <p className="text-xs text-muted leading-relaxed pr-4">
              A partner passionate about SME's online presence and growth, building foundations for sustainable visibility and lead capture.
            </p>
          </div>

          <div>
            <h4 className="font-syne text-xs font-bold text-brand-text mb-4 uppercase tracking-widest">Services</h4>
            <ul className="space-y-2.5">
              <li><Link href="/services#social" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Social Media Management</Link></li>
              <li><Link href="/services#content" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Content Production</Link></li>
              <li><Link href="/services#seo" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Website SEO & Copy</Link></li>
              <li><Link href="/services#reputation" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Google Business & Review Management</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-syne text-xs font-bold text-brand-text mb-4 uppercase tracking-widest">Company</h4>
            <ul className="space-y-2.5">
              <li><Link href="/" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Home</Link></li>
              <li><Link href="/services" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Services</Link></li>
              <li><a href="/#about" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">About</a></li>
              <li><Link href="/blog" onClick={handleNavClick} className="text-xs text-muted hover:text-sky-custom transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-syne text-xs font-bold text-brand-text mb-4 uppercase tracking-widest">Get In Touch</h4>
            <ul className="space-y-2.5 mb-6">
              <li><a href="mailto:info@visibl.digital" className="text-xs text-muted hover:text-sky-custom transition-colors">info@visibl.digital</a></li>
              <li><a href="mailto:joshua@visibl.digital" className="text-xs text-muted hover:text-sky-custom transition-colors">joshua@visibl.digital</a></li>
              <li className="text-xs text-muted"></li>
            </ul>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-audit-modal'))}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-custom hover:text-white transition-colors group cursor-pointer"
            >
              Free audit <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </button>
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
