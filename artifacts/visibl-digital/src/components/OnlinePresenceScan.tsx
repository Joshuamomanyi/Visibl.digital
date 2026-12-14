import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Globe, Grid, Search, Star, BarChart3, X, CheckCircle2, ArrowLeft } from 'lucide-react';

const scanItems = [
  { id: 1, label: "Website health", desc: "Speed, SEO, mobile, broken links, SSL", icon: <Globe className="w-6 h-6" />, color: "text-sky-custom" },
  { id: 2, label: "Social media presence", desc: "Instagram, Facebook, LinkedIn, TikTok", icon: <Grid className="w-6 h-6" />, color: "text-sky-custom" },
  { id: 3, label: "SEO visibility", desc: "Keyword rankings, domain authority, Maps", icon: <Search className="w-6 h-6" />, color: "text-sky-custom" },
  { id: 4, label: "Reputation & reviews", desc: "Google, Yelp, Trustpilot, sentiment", icon: <Star className="w-6 h-6" />, color: "text-amber-custom" },
  { id: 5, label: "Competitor benchmarking", desc: "Identifying and scanning your top rivals", icon: <BarChart3 className="w-6 h-6" />, color: "text-violet-custom" }
];

export function OnlinePresenceScan() {
  const [url, setUrl] = useState('');
  const [scannedUrl, setScannedUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [activeScanItem, setActiveScanItem] = useState(-1);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    businessType: '',
    industry: '',
    goal: ''
  });

  // Body scroll lock management
  useEffect(() => {
    if (showLeadModal || isScanning) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showLeadModal, isScanning]);

  // Event listeners to open/close modal cleanly
  useEffect(() => {
    const handleOpenModal = () => {
      setShowLeadModal(true);
      setScannedUrl('Manual Request');
      setShowSuccess(false);
      setSubmitError('');
    };

    const handleCloseModal = () => {
      setShowLeadModal(false);
      setShowSuccess(false);
      setSubmitError('');
    };

    window.addEventListener('open-audit-modal', handleOpenModal);
    window.addEventListener('close-audit-modal', handleCloseModal);
    window.addEventListener('hashchange', handleCloseModal);
    window.addEventListener('popstate', handleCloseModal);

    return () => {
      window.removeEventListener('open-audit-modal', handleOpenModal);
      window.removeEventListener('close-audit-modal', handleCloseModal);
      window.removeEventListener('hashchange', handleCloseModal);
      window.removeEventListener('popstate', handleCloseModal);
    };
  }, []);

  // Scan progress interval
  useEffect(() => {
    if (!isScanning) return;

    let progress = 0;
    const progressInterval = setInterval(() => {
      progress += 1;
      setScanProgress(progress);

      if (progress === 8) setActiveScanItem(0);
      else if (progress === 25) setActiveScanItem(1);
      else if (progress === 45) setActiveScanItem(2);
      else if (progress === 65) setActiveScanItem(3);
      else if (progress === 85) setActiveScanItem(4);

      if (progress >= 100) {
        clearInterval(progressInterval);
        setTimeout(() => {
          setIsScanning(false);
          setShowLeadModal(true);
          setShowSuccess(false);
          setSubmitError('');
          setScanProgress(0);
          setActiveScanItem(-1);
        }, 800);
      }
    }, 250);

    return () => clearInterval(progressInterval);
  }, [isScanning]);

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setScannedUrl(url);
    setIsScanning(true);
  };

  const closeModal = () => {
    setShowLeadModal(false);
    setShowSuccess(false);
    setSubmitError('');
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    const payload = new FormData();
    payload.append('access_key', '94f69937-1742-4868-b41a-27e26e639296');
    payload.append('scanned_url', scannedUrl);
    payload.append('name', formData.name);
    payload.append('business_name', formData.businessName);
    payload.append('email', formData.email);
    payload.append('phone', formData.phone);
    payload.append('business_type', formData.businessType);
    payload.append('industry', formData.industry);
    payload.append('biggest_goal', formData.goal);
    payload.append('subject', `Free Audit Request: ${scannedUrl}`);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });

      if (res.ok) {
        setShowSuccess(true);
        setUrl('');
        setFormData({ name: '', businessName: '', email: '', phone: '', businessType: '', industry: '', goal: '' });
      } else {
        setSubmitError('Something went wrong. Please try again.');
      }
    } catch {
      setSubmitError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="scan" className="relative z-10 w-full bg-surface/50 border-t border-b border-[rgba(255,255,255,0.06)] py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center">
        <p className="text-xs font-semibold tracking-widest text-sky-custom text-center mb-3 uppercase">
          ONLINE PRESENCE SCANNER
        </p>
        <h2 className="font-syne text-[28px] sm:text-[36px] md:text-[44px] font-extrabold text-brand-text text-center tracking-tight-custom mb-4 leading-tight">
          See How You Show Up Online
        </h2>
        <p className="text-sm sm:text-base text-muted text-center max-w-[480px] mx-auto mb-10 leading-[1.6]">
          Enter your business URL and we'll analyse your entire digital footprint.
        </p>

        <div className="w-full max-w-[540px] mx-auto mb-6">
          <form onSubmit={handleScanSubmit} className="flex flex-col sm:flex-row gap-2 w-full">
            <input
              type="text"
              placeholder="yourbusiness.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
              className="w-full bg-surface border border-[rgba(255,255,255,0.11)] text-brand-text font-sans text-[14px] sm:text-[15px] px-[16px] h-[52px] rounded-xl outline-none focus:border-sky-custom focus:ring-1 focus:ring-sky-custom transition-all"
            />
            <button
              type="submit"
              className="w-full sm:w-auto h-[52px] px-6 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne text-[14px] sm:text-[15px] font-bold whitespace-nowrap hover:shadow-[0_8px_24px_rgba(56,189,248,0.25)] transition-all duration-200 cursor-pointer"
            >
              Send my free audit request &rarr;
            </button>
          </form>
        </div>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-4">
          {['No signup', '<60 seconds', 'Always free', '200+ scanned'].map((badge) => (
            <span key={badge} className="flex items-center gap-1.5 text-[12px] text-muted">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-custom" /> {badge}
            </span>
          ))}
        </div>
      </div>

      {/* ── Scanner Animation Overlay ── */}
      {isScanning && createPortal(
        <div
          style={{ zIndex: 100000 }}
          className="fixed inset-0 bg-brand-bg/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 animate-in fade-in duration-300"
        >
          <div className="w-full max-w-lg mb-8">
            <div className="flex justify-between items-center mb-2 font-syne">
              <span className="text-sky-custom font-bold">Scanning Digital Imprint...</span>
              <span className="text-brand-text">{scanProgress}%</span>
            </div>
            <div className="h-2 w-full bg-surface-2 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-custom to-violet-custom transition-all duration-300 ease-out"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
          </div>

          <div className="w-full max-w-lg space-y-4">
            {scanItems.map((item, index) => (
              <div
                key={item.id}
                className={`flex items-start gap-4 p-4 rounded-xl border transition-all duration-500 transform ${
                  activeScanItem >= index
                    ? 'opacity-100 translate-y-0 border-[rgba(255,255,255,0.11)] bg-surface-2'
                    : 'opacity-0 translate-y-4 border-transparent'
                } ${activeScanItem === index ? 'border-sky-custom/50 bg-sky-custom/5 shadow-[0_0_20px_rgba(56,189,248,0.1)]' : ''}`}
              >
                <div className={`mt-0.5 ${activeScanItem >= index ? item.color : 'text-muted'}`}>
                  {item.icon}
                </div>
                <div className="flex-1 text-left">
                  <h4 className="font-syne font-bold text-brand-text mb-0.5">{item.label}</h4>
                  <p className="text-sm text-muted">{item.desc}</p>
                </div>
                {activeScanItem > index && <CheckCircle2 className="w-5 h-5 text-green-custom mt-1" />}
                {activeScanItem === index && (
                  <div className="w-5 h-5 rounded-full border-2 border-sky-custom border-t-transparent animate-spin mt-1" />
                )}
              </div>
            ))}
          </div>
        </div>,
        document.body
      )}

      {/* ── Lead Capture Modal (Rendered via React Portal directly into body) ── */}
      {showLeadModal && createPortal(
        <div
          style={{ zIndex: 100000 }}
          className="fixed inset-0 flex items-center justify-center p-4 overflow-y-auto"
        >
          {/* Backdrop Blur & Semi-transparent dark background */}
          <div
            className="fixed inset-0 bg-[rgba(10,10,15,0.7)] backdrop-blur-[12px]"
            style={{ zIndex: 100000 }}
            onClick={closeModal}
          />

          {/* Modal Container Card */}
          <div
            style={{ position: 'relative', zIndex: 100001 }}
            className="w-full max-w-md bg-surface border border-[rgba(255,255,255,0.11)] rounded-2xl shadow-2xl animate-in fade-in zoom-in duration-300 my-6"
          >
            <div className="p-6 relative">

              {/* Modal Header Bar with Back Arrow and Close button */}
              <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.08)] pb-3.5 mb-5">
                <button
                  type="button"
                  onClick={closeModal}
                  className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-brand-text transition-colors py-1.5 px-3 rounded-lg bg-surface-2 border border-[rgba(255,255,255,0.08)] cursor-pointer group"
                  aria-label="Back to homepage"
                >
                  <ArrowLeft className="w-4 h-4 text-sky-custom group-hover:-translate-x-0.5 transition-transform" />
                  <span className="font-syne font-semibold">← Back</span>
                </button>
                <h3 className="font-syne text-base font-bold text-brand-text">Send Audit Request</h3>
                <button
                  type="button"
                  onClick={closeModal}
                  className="text-muted hover:text-brand-text transition-colors p-1 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-full bg-green-custom/10 text-green-custom flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="text-sm text-muted">
                  Tell us about your business. We'll review your online presence and send a full audit within 24 hours — no cost, no commitment.
                </p>
              </div>

              {showSuccess ? (
                <div className="text-center py-8 px-4">
                  <div className="w-16 h-16 rounded-full bg-green-custom/10 text-green-custom flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-syne text-xl font-bold text-brand-text mb-3">Audit Request Received.</h4>
                  <p className="text-sm text-muted leading-relaxed">
                    Our team is analyzing your presence and will email your report within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="mt-8 h-11 px-8 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne font-bold text-sm hover:shadow-[0_4px_20px_rgba(56,189,248,0.25)] transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form id="audit-form" onSubmit={handleLeadSubmit} className="space-y-4">
                  <input type="hidden" name="scanned_url" value={scannedUrl} />

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text" name="name" placeholder="Your name"
                      value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full bg-surface-2 border border-[rgba(255,255,255,0.11)] text-brand-text text-sm px-4 h-11 rounded-xl outline-none focus:border-sky-custom transition-colors"
                    />
                    <input
                      type="text" name="business_name" placeholder="Business name"
                      value={formData.businessName} onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      required
                      className="w-full bg-surface-2 border border-[rgba(255,255,255,0.11)] text-brand-text text-sm px-4 h-11 rounded-xl outline-none focus:border-sky-custom transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="email" name="email" placeholder="Email address"
                      value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full bg-surface-2 border border-[rgba(255,255,255,0.11)] text-brand-text text-sm px-4 h-11 rounded-xl outline-none focus:border-sky-custom transition-colors"
                    />
                    <input
                      type="tel" name="phone" placeholder="Phone number"
                      value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-surface-2 border border-[rgba(255,255,255,0.11)] text-brand-text text-sm px-4 h-11 rounded-xl outline-none focus:border-sky-custom transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text" name="business_type" placeholder="Business type"
                      value={formData.businessType} onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      required
                      className="w-full bg-surface-2 border border-[rgba(255,255,255,0.11)] text-brand-text text-sm px-4 h-11 rounded-xl outline-none focus:border-sky-custom transition-colors"
                    />
                    <select
                      name="industry" required
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full bg-surface-2 border border-[rgba(255,255,255,0.11)] text-brand-text text-sm px-4 h-11 rounded-xl outline-none focus:border-sky-custom transition-colors appearance-none"
                    >
                      <option value="" disabled>Select industry</option>
                      <option value="Retail">Retail</option>
                      <option value="Restaurant & Food">Restaurant & Food</option>
                      <option value="Health & Wellness">Health & Wellness</option>
                      <option value="Real Estate">Real Estate</option>
                      <option value="Professional Services">Professional Services</option>
                      <option value="Home Services">Home Services</option>
                      <option value="Beauty & Personal Care">Beauty & Personal Care</option>
                      <option value="Automotive">Automotive</option>
                      <option value="Legal">Legal</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <textarea
                    name="biggest_goal" placeholder="Biggest goal right now"
                    rows={3}
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    required
                    className="w-full bg-surface-2 border border-[rgba(255,255,255,0.11)] text-brand-text text-sm p-4 rounded-xl outline-none focus:border-sky-custom transition-colors resize-none"
                  />

                  {submitError && (
                    <p className="text-red-400 text-xs text-center">{submitError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 bg-gradient-to-br from-sky-custom to-violet-custom text-white rounded-xl font-syne font-bold hover:shadow-[0_4px_20px_rgba(56,189,248,0.25)] transition-all mt-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Audit Request →'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
