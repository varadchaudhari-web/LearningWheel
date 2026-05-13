import { CheckCircle, Monitor, Volume2, Keyboard, Eye } from 'lucide-react';

export default function Accessibility() {
  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-r from-primary-700 to-primary-500 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-display font-bold text-white mb-2">Accessibility Statement</h1>
          <p className="text-white/70 text-sm">LearningWheel is committed to digital inclusion for all learners.</p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card-base p-8 space-y-8">
          <p className="text-sm text-lw-text-secondary leading-relaxed">
            LearningWheel is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone and apply relevant accessibility standards.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: Monitor, title: 'WCAG 2.1 AA Compliant', desc: 'Our platform meets Web Content Accessibility Guidelines 2.1 Level AA standards.', color: 'bg-primary-50 text-primary-600' },
              { icon: Keyboard, title: 'Keyboard Navigation', desc: 'All interactive elements are fully accessible via keyboard navigation.', color: 'bg-secondary-50 text-secondary-600' },
              { icon: Eye, title: 'Screen Reader Support', desc: 'Compatible with NVDA, JAWS, VoiceOver, and other screen reading tools.', color: 'bg-purple-50 text-purple-600' },
              { icon: Volume2, title: 'Video Captions', desc: 'All course videos include accurate closed captions and transcripts.', color: 'bg-green-50 text-green-600' },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="p-5 bg-lw-surface rounded-xl border border-lw-border">
                <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lw-text text-sm mb-1">{title}</h3>
                <p className="text-xs text-lw-text-secondary leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <section>
            <h2 className="text-base font-bold text-lw-text mb-3">Known Limitations</h2>
            <ul className="space-y-2">
              {[
                'Some interactive coding exercises may have limited screen reader support — we are actively working on improvements.',
                'Complex data visualizations in analytics dashboards may not be fully accessible — text alternatives are being added.',
              ].map(item => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-lw-text-secondary">
                  <CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-lw-text mb-3">Feedback & Contact</h2>
            <p className="text-sm text-lw-text-secondary leading-relaxed">
              We welcome your feedback on the accessibility of LearningWheel. If you experience any barriers or have suggestions for improvement, please contact us at accessibility@learningwheel.io or call +1 (888) 440-2024. We aim to respond within 2 business days.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
