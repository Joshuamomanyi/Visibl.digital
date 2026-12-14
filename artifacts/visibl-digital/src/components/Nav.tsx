import React, { useState, useEffect } from 'react';
import { Menu, X, Linkedin } from 'lucide-react';
import { Link, useLocation } from 'wouter';

export function Nav() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleNavClick = () => {
    window.dispatchEvent(new CustomEvent('close-audit-modal'));
    setIsMobileMenuOpen(false);
  };

  const openAuditModal = (e: React.MouseEvent) => {
    e.preventDefault();
    handleNavClick();
    window.dispatchEvent(new CustomEvent('open-audit-modal'));
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-12 py-4 flex items-center justify-between border-b border-[rgba(255,255,255,0.06)] bg-[rgba(6,8,16,0.82)] backdrop-blur-[24px]">
        <Link href="/" onClick={handleNavClick} className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#0ea5e9] to-[#7c5cfc] flex items-center justify-center">
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M2 12h22M12 2v20" />
            </svg>
          </div>
          <span className="font-syne text-[18px] sm:text-[19px] font-extrabold tracking-tight-custom logo-text-grad">Visibl Digital</span>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          <Link href="/" onClick={handleNavClick} className={`text-sm transition-colors duration-200 ${location === '/' ? 'text-sky-custom font-semibold' : 'text-muted hover:text-brand-text'}`}>
            Home
          </Link>
          <Link href="/services" onClick={handleNavClick} className={`text-sm transition-colors duration-200 ${location === '/services' ? 'text-sky-custom font-semibold' : 'text-muted hover:text-brand-text'}`}>
            Services
          </Link>
          <a href="/#about" onClick={handleNavClick} className="text-sm text-muted hover:text-brand-text transition-colors duration-200">
            About
          </a>
          <Link href="/blog" onClick={handleNavClick} className={`text-sm transition-colors duration-200 ${location === '/blog' ? 'text-sky-custom font-semibold' : 'text-muted hover:text-brand-text'}`}>
            Blog
          </Link>
        </div>

        <div className="hidden sm:flex items-center gap-3.5">
          {/*<a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-[#0a66c2] transition-colors duration-200" aria-label="LinkedIn Profile">
            <Linkedin className="w-5 h-5 fill-current" />
          </a>*/}
          <button onClick={openAuditModal} className="text-[12px] sm:text-[13px] font-medium px-4 sm:px-[18px] py-2 border border-[rgba(255,255,255,0.11)] rounded-full text-brand-text bg-[rgba(255,255,255,0.04)] transition-all duration-200 hover:bg-[rgba(56,189,248,0.11)] hover:border-[rgba(56,189,248,0.28)] cursor-pointer">
            Free Audit Scan
          </button>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden text-brand-text focus:outline-none p-1 cursor-pointer"
          aria-label="Toggle Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-brand-bg transform transition-transform duration-300 lg:hidden flex flex-col p-6 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex items-center justify-between pb-6 border-b border-[rgba(255,255,255,0.06)]">
          <Link href="/" onClick={handleNavClick} className="font-syne text-lg font-extrabold logo-text-grad">
            Visibl Digital
          </Link>
          <button onClick={() => setIsMobileMenuOpen(false)} className="text-muted hover:text-brand-text p-1">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="flex flex-col gap-6 pt-8 text-lg font-syne">
          <Link href="/" onClick={handleNavClick} className={`transition-colors ${location === '/' ? 'text-sky-custom font-bold' : 'text-muted hover:text-brand-text'}`}>
            Home
          </Link>
          <Link href="/services" onClick={handleNavClick} className={`transition-colors ${location === '/services' ? 'text-sky-custom font-bold' : 'text-muted hover:text-brand-text'}`}>
            Services
          </Link>
          <a href="/#about" onClick={handleNavClick} className="text-muted hover:text-brand-text transition-colors">
            About
          </a>
          <Link href="/blog" onClick={handleNavClick} className={`transition-colors ${location === '/blog' ? 'text-sky-custom font-bold' : 'text-muted hover:text-brand-text'}`}>
            Blog
          </Link>
        </div>
        <div className="mt-auto pt-6 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-[#0a66c2] flex items-center gap-2 text-sm">
            <Linkedin className="w-5 h-5 fill-current" /> Connecting Link
          </a>
          <button onClick={openAuditModal} className="text-xs font-medium px-4 py-2 border border-[rgba(255,255,255,0.11)] rounded-full text-brand-text bg-[rgba(255,255,255,0.04)] cursor-pointer">
            Free Audit Scan
          </button>
        </div>
      </div>
    </>
  );
}
