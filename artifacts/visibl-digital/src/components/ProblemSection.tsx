export function ProblemSection() {
  return (
    <section className="relative z-10 px-4 sm:px-6 py-20 max-w-6xl mx-auto">
      <div className="premium-card rounded-3xl p-8 sm:p-12 border border-[rgba(255,255,255,0.08)] bg-surface">
        <p className="text-xs font-semibold tracking-widest text-sky-custom mb-3 uppercase">THE LOCAL VISIBILITY GAP</p>
        <h2 className="font-syne text-[28px] sm:text-[38px] font-extrabold text-brand-text mb-6 leading-tight">
          Customers can choose a competitor before they call you.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4 text-sm sm:text-base text-muted leading-relaxed">
            <p>Small businesses lose inquiries when nearby competitors have clearer Google profiles, more recent reviews and a consistent social presence.</p>
            <p>Incomplete information and slow follow-up make potential customers pause. A customer may move on before you have a chance to explain the service.</p>
          </div>
          <div className="space-y-4">
            {[
              'Clearer Google profile and service information',
              'An honest, consistent review process',
              'Faster and more complete follow-up',
              'A more consistent public presence'
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm text-brand-text">
                <span className="w-2 h-2 rounded-full bg-sky-custom mt-2 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-8 text-sm sm:text-base text-muted text-center">
        Helping businesses in Dallas-Fort Worth, Houston, San Antonio, Austin and across Texas.
      </p>
    </section>
  );
}
