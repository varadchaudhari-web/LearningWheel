export default function Terms() {
  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-r from-primary-700 to-primary-500 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-display font-bold text-white mb-2">Terms of Service</h1>
          <p className="text-white/70 text-sm">Last updated: May 1, 2025</p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card-base p-8 space-y-8 text-sm text-lw-text-secondary leading-relaxed">
          {[
            { title: '1. Acceptance of Terms', content: 'By accessing and using LearningWheel, you accept and agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, please do not use our platform.' },
            { title: '2. Account Registration', content: 'To access most features, you must create an account. You agree to provide accurate, current, and complete information and to update your information to keep it accurate. You are responsible for safeguarding your password and for all activities under your account.' },
            { title: '3. Course Enrollment and Access', content: 'Upon enrollment and payment, you receive a non-transferable, non-exclusive license to access course content for personal educational use only. Course access is subject to our refund policy and may not be shared, resold, or redistributed.' },
            { title: '4. Content Standards', content: 'Instructors are responsible for the accuracy and quality of their course content. LearningWheel reserves the right to review, modify, or remove any content that violates our community guidelines or applicable laws.' },
            { title: '5. Intellectual Property', content: 'All platform content, including course materials, software, and branding, is owned by LearningWheel or its licensors. Certificates are issued to individual learners and may not be reproduced or falsified.' },
            { title: '6. Refund Policy', content: 'We offer a 30-day money-back guarantee on all paid plans. Refund requests must be submitted within 30 days of purchase. Refunds are processed within 5-10 business days to the original payment method.' },
            { title: '7. Limitation of Liability', content: 'LearningWheel shall not be liable for indirect, incidental, special, consequential, or punitive damages arising from your use of the platform. Our total liability shall not exceed the amount paid by you in the 12 months preceding the claim.' },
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
