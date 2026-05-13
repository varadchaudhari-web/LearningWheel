export default function Cookie() {
  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-r from-primary-700 to-primary-500 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-display font-bold text-white mb-2">Cookie Policy</h1>
          <p className="text-white/70 text-sm">Last updated: May 1, 2025</p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card-base p-8 space-y-8 text-sm text-lw-text-secondary leading-relaxed">
          <section>
            <h2 className="text-base font-bold text-lw-text mb-3">What Are Cookies</h2>
            <p>Cookies are small text files stored on your device when you visit our platform. They help us recognize your browser, remember your preferences, and improve your experience.</p>
          </section>
          <section>
            <h2 className="text-base font-bold text-lw-text mb-3">Types of Cookies We Use</h2>
            <div className="space-y-3">
              {[
                { type: 'Essential Cookies', desc: 'Required for core platform functionality — login sessions, security, and basic navigation. Cannot be disabled.' },
                { type: 'Performance Cookies', desc: 'Help us understand how users interact with the platform by collecting anonymous analytics data (page views, error reports).' },
                { type: 'Functional Cookies', desc: 'Remember your preferences such as language, video quality settings, and learning progress.' },
                { type: 'Marketing Cookies', desc: 'Used to deliver relevant advertisements and track campaign effectiveness. Can be opted out of via cookie settings.' },
              ].map(c => (
                <div key={c.type} className="p-4 bg-lw-surface rounded-xl border border-lw-border">
                  <p className="font-semibold text-lw-text mb-1">{c.type}</p>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-base font-bold text-lw-text mb-3">Managing Cookies</h2>
            <p>You can control cookie settings through your browser preferences. To opt out of analytics cookies, adjust settings in your Account Privacy section. Note that disabling some cookies may affect platform functionality.</p>
          </section>
          <section>
            <h2 className="text-base font-bold text-lw-text mb-3">Contact</h2>
            <p>For cookie-related questions, contact privacy@learningwheel.io</p>
          </section>
        </div>
      </div>
    </div>
  );
}
