import { CheckCircle2 } from 'lucide-react';

const auditChecks = [
  'Google Business Profile completeness',
  'Recent reviews and response activity',
  'Website service and conversion readiness',
  'Social profile consistency',
  'Illustrative local search ranking checks'
];

export function AuditPreview() {
  return (
    <section className="relative z-10 px-4 sm:px-6 py-20 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <p className="text-xs font-semibold tracking-widest text-sky-custom mb-3 uppercase">SAMPLE AUDIT CHECKLIST</p>
        <h2 className="font-syne text-[28px] sm:text-[38px] font-extrabold text-brand-text">
          Illustrative view of a digital presence audit
        </h2>
      </div>
      <div className="premium-card rounded-3xl p-8 border border-[rgba(255,255,255,0.08)]">
        <p className="text-xs text-muted mb-6">
          Sample/illustrative: these checks describe what a review may include and are not a real business audit or verified score.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {auditChecks.map((check) => (
            <div key={check} className="rounded-xl bg-surface-2 border border-[rgba(255,255,255,0.08)] p-4 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-sky-custom shrink-0 mt-0.5" />
              <span className="text-sm text-brand-text">{check}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
