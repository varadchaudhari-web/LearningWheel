export default function Privacy() {
  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-r from-primary-700 to-primary-500 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-display font-bold text-white mb-2">Privacy Policy</h1>
          <p className="text-white/70 text-sm">Last updated: May 1, 2025</p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card-base p-8 space-y-8 text-sm text-lw-text-secondary leading-relaxed">
          {[
            { title: '1. Information We Collect', content: 'We collect information you provide directly, such as when you create an account, enroll in courses, or contact support. This includes your name, email address, payment information, and learning activity data. We also automatically collect usage data, device information, and cookies when you use our platform.' },
            { title: '2. How We Use Your Information', content: 'We use your information to provide, personalize, and improve our services. This includes powering AI-driven learning recommendations, tracking your course progress, issuing certificates, processing payments, and communicating with you about your account and our services.' },
            { title: '3. Data Sharing', content: 'We do not sell your personal information. We may share data with trusted service providers who help us operate our platform (e.g., payment processors, cloud hosting providers) under strict confidentiality agreements. We may also share anonymized, aggregated data for analytics purposes.' },
            { title: '4. Data Security', content: 'We implement industry-standard security measures including SSL encryption, regular security audits, and access controls to protect your data. However, no method of transmission over the internet is 100% secure.' },
            { title: '5. Your Rights', content: 'You have the right to access, correct, or delete your personal data at any time. You can also request data portability, opt out of marketing communications, and withdraw consent for data processing. Contact privacy@learningwheel.io to exercise these rights.' },
            { title: '6. Cookies', content: 'We use cookies and similar tracking technologies to enhance your experience, analyze usage patterns, and deliver personalized content. You can control cookie settings in your browser, though disabling cookies may affect some platform features.' },
            { title: '7. Contact Us', content: 'For privacy-related questions or to exercise your data rights, contact our Data Protection Officer at privacy@learningwheel.io or write to LearningWheel Inc., 123 Mission Street, San Francisco, CA 94105.' },
          ].map(section => (
            <section key={section.title}>
              <h2 className="text-base font-bold text-lw-text mb-3">{section.title}</h2>
              <p>{section.content}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
