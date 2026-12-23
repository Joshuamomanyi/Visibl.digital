import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { PHONE_DISPLAY, PHONE_TEL } from '@/config/contact';

export function Nav() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const [theme, setTheme] = useState(() =>
    document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
  );
  const [soundOn, setSoundOn] = useState(
    () => document.documentElement.getAttribute('data-sfx') !== 'off',
  );

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleNavClick = () => {
    window.dispatchEvent(new CustomEvent('close-audit-modal'));
    setIsMobileMenuOpen(false);
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      nextTheme === 'dark' ? '#0A1128' : '#F5F7FB',
    );
    setTheme(nextTheme);
    try {
      localStorage.setItem('visibl-theme', nextTheme);
    } catch {
      // The theme remains active for this page view when storage is unavailable.
    }
  };

  const toggleSound = () => {
    const nextSoundOn = !soundOn;
    document.documentElement.setAttribute('data-sfx', nextSoundOn ? 'on' : 'off');
    setSoundOn(nextSoundOn);
    try {
      localStorage.setItem('visibl-sfx', nextSoundOn ? 'on' : 'off');
    } catch {
      // The sound preference remains active for this page view when storage is unavailable.
    }
  };

  return (
    <>
      <nav className="site-header fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-12 py-4 flex items-center justify-between">
        <Link href="/" onClick={handleNavClick} className="flex items-center gap-1">
          <span className="relative h-7 w-7 shrink-0 -translate-y-1">
            <img
              src="/Icon-svg.svg"
              alt=""
              className="absolute left-1/2 top-1/2 h-9 w-9 max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
            />
          </span>
          <span className="font-syne text-[18px] sm:text-[19px] font-extrabold tracking-tight-custom logo-text-grad">Visibl Digital</span>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          <Link href="/" onClick={handleNavClick} aria-current={location === '/' ? 'page' : undefined} className={`text-sm transition-colors duration-200 ${location === '/' ? 'text-sky-custom font-semibold' : 'text-muted hover:text-brand-text'}`}>
            Home
          </Link>
          <Link href="/services" onClick={handleNavClick} aria-current={location === '/services' ? 'page' : undefined} className={`text-sm transition-colors duration-200 ${location === '/services' ? 'text-sky-custom font-semibold' : 'text-muted hover:text-brand-text'}`}>
            Services
          </Link>
          <Link href="/industries" onClick={handleNavClick} aria-current={location === '/industries' || location.startsWith('/industries/') ? 'page' : undefined} className={`text-sm transition-colors duration-200 ${location === '/industries' || location.startsWith('/industries/') ? 'text-sky-custom font-semibold' : 'text-muted hover:text-brand-text'}`}>
            Industries
          </Link>
          <Link href="/about" onClick={handleNavClick} aria-current={location === '/about' ? 'page' : undefined} className={`text-sm transition-colors duration-200 ${location === '/about' ? 'text-sky-custom font-semibold' : 'text-muted hover:text-brand-text'}`}>
            About
          </Link>
          <Link href="/contact" onClick={handleNavClick} aria-current={location === '/contact' ? 'page' : undefined} className={`text-sm transition-colors duration-200 ${location === '/contact' ? 'text-sky-custom font-semibold' : 'text-muted hover:text-brand-text'}`}>
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3.5">
          <div className="flex items-center gap-1">
            <button
              id="themeBtn"
              type="button"
              className="icon-btn"
              data-sound="select"
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Turn lights on (switch to light mode)' : 'Turn lights off (switch to dark mode)'}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <Sun className="ico-sun w-5 h-5" aria-hidden="true" /> : <Moon className="ico-moon w-5 h-5" aria-hidden="true" />}
            </button>
            <button
              id="sfxBtn"
              type="button"
              className="icon-btn hidden min-[360px]:inline-flex"
              data-sound="off"
              aria-pressed={soundOn}
              aria-label={soundOn ? 'Turn click sound off' : 'Turn click sound on'}
              onClick={toggleSound}
            >
              {soundOn ? <Volume2 className="ico-vol-on w-5 h-5" aria-hidden="true" /> : <VolumeX className="ico-vol-off w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
          <div className="hidden sm:flex items-center gap-3.5">
          <a href={`tel:${PHONE_TEL}`} data-sound="success" className="text-[12px] sm:text-[13px] text-muted hover:text-sky-custom transition-colors">
            {PHONE_DISPLAY}
          </a>
          {/*<a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-[#0a66c2] transition-colors duration-200" aria-label="LinkedIn Profile">
            <Linkedin className="w-5 h-5 fill-current" />
          </a>*/}
          <Link href="/audit" onClick={handleNavClick} aria-current={location === '/audit' || location === '/connecting-link' ? 'page' : undefined} className={`text-[12px] sm:text-[13px] font-medium px-4 sm:px-[18px] py-2 border rounded-full transition-all duration-200 cursor-pointer ${location === '/audit' || location === '/connecting-link' ? 'border-sky-custom/40 text-sky-custom bg-sky-custom/10' : 'border-[rgba(255,255,255,0.11)] text-brand-text bg-[rgba(255,255,255,0.04)] hover:bg-[rgba(56,189,248,0.11)] hover:border-[rgba(56,189,248,0.28)]'}`}>
            Free Audit Scan
          </Link>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden text-brand-text focus:outline-none p-1 cursor-pointer"
            aria-label="Toggle Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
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
          <Link href="/" onClick={handleNavClick} aria-current={location === '/' ? 'page' : undefined} className={`transition-colors ${location === '/' ? 'text-sky-custom font-bold' : 'text-muted hover:text-brand-text'}`}>
            Home
          </Link>
          <Link href="/services" onClick={handleNavClick} aria-current={location === '/services' ? 'page' : undefined} className={`transition-colors ${location === '/services' ? 'text-sky-custom font-bold' : 'text-muted hover:text-brand-text'}`}>
            Services
          </Link>
          <Link href="/industries" onClick={handleNavClick} aria-current={location === '/industries' || location.startsWith('/industries/') ? 'page' : undefined} className={`transition-colors ${location === '/industries' || location.startsWith('/industries/') ? 'text-sky-custom font-bold' : 'text-muted hover:text-brand-text'}`}>
            Industries
          </Link>
          <Link href="/about" onClick={handleNavClick} aria-current={location === '/about' ? 'page' : undefined} className={`transition-colors ${location === '/about' ? 'text-sky-custom font-bold' : 'text-muted hover:text-brand-text'}`}>
            About
          </Link>
          <Link href="/contact" onClick={handleNavClick} aria-current={location === '/contact' ? 'page' : undefined} className={`transition-colors ${location === '/contact' ? 'text-sky-custom font-bold' : 'text-muted hover:text-brand-text'}`}>
            Contact
          </Link>
        </div>
        <div className="mt-auto pt-6 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between">
          <Link
            href="/connecting-link"
            onClick={handleNavClick}
            aria-current={location === '/connecting-link' ? 'page' : undefined}
            className={`flex items-center gap-2 text-sm transition-colors ${location === '/connecting-link' ? 'text-sky-custom font-semibold' : 'text-muted hover:text-sky-custom'}`}
          >
            <ArrowRight className="w-4 h-4" /> Connecting Link
          </Link>
          <Link href="/audit" onClick={handleNavClick} aria-current={location === '/audit' || location === '/connecting-link' ? 'page' : undefined} className={`text-xs font-medium px-4 py-2 border rounded-full cursor-pointer ${location === '/audit' || location === '/connecting-link' ? 'border-sky-custom/40 text-sky-custom bg-sky-custom/10' : 'border-[rgba(255,255,255,0.11)] text-brand-text bg-[rgba(255,255,255,0.04)]'}`}>
            Free Audit Scan
          </Link>
        </div>
      </div>
    </>
  );
}
