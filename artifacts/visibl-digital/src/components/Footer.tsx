import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[rgba(255,255,255,0.06)] bg-surface-3 mt-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-sky-custom to-violet-custom flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 12h22M12 2v20"/></svg>
              </div>
              <span className="font-syne text-[16px] font-extrabold tracking-tight-custom logo-text-grad">Visibl Digital</span>
            </Link>
            <p className="text-xs text-muted leading-relaxed pr-4">
              A partner passionate about SME's online presence and growth, building foundations for sustainable organic visibility and lead capture.
            </p>
          </div>

          <div>
            <h4 className="font-syne text-xs font-bold text-brand-text mb-4 uppercase tracking-widest">Services</h4>
            <ul className="space-y-2.5">
              <li><a href="#services" className="text-xs text-muted hover:text-sky-custom transition-colors">Social Media Management</a></li>
              <li><a href="#services" className="text-xs text-muted hover:text-sky-custom transition-colors">Content Production</a></li>
              <li><a href="#services" className="text-xs text-muted hover:text-sky-custom transition-colors">Website SEO & Copy</a></li>
              <li><a href="#services" className="text-xs text-muted hover:text-sky-custom transition-colors">Google Business & Review Management</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-syne text-xs font-bold text-brand-text mb-4 uppercase tracking-widest">Company</h4>
            <ul className="space-y-2.5">
              <li><Link href="/" className="text-xs text-muted hover:text-sky-custom transition-colors">Home</Link></li>
              <li><a href="#about" className="text-xs text-muted hover:text-sky-custom transition-colors">About</a></li>
              <li><a href="#pricing" className="text-xs text-muted hover:text-sky-custom transition-colors">Pricing</a></li>
              <li><a href="#blog" className="text-xs text-muted hover:text-sky-custom transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-syne text-xs font-bold text-brand-text mb-4 uppercase tracking-widest">Get In Touch</h4>
            <ul className="space-y-2.5 mb-6">
              <li className="text-xs text-muted">info@visibl.digital</li>
              <li className="text-xs text-muted">Calgary, AB</li>
            </ul>
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-audit-modal'))}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-custom hover:text-white transition-colors group"
            >
              Free audit <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>

        <div className="border-t border-[rgba(255,255,255,0.06)] mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-muted">&copy; {new Date().getFullYear()} Visibl. Digital. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-[11px] text-muted hover:text-brand-text">Terms</a>
            <a href="#" className="text-[11px] text-muted hover:text-brand-text">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
