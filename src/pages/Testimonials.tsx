import { BookOpen, Star, Quote } from 'lucide-react';
import { MOCK_TESTIMONIALS } from '@/constants/mockData';
import { Link } from 'react-router-dom';
import SmartCta from '@/components/common/SmartCta';

export default function Testimonials() {
  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-500 py-20 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <span className="text-sm font-semibold text-secondary-300 uppercase tracking-wider">Social Proof</span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mt-3 mb-4">
            What Our Learners Say
          </h1>
          <p className="text-white/80 text-lg">
            Real stories from real people who transformed their careers with LearningWheel.
          </p>
          <div className="flex items-center justify-center gap-6 mt-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-white">4.9/5</p>
              <p className="text-white/60 text-sm">Average Rating</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center">
              <p className="text-3xl font-bold text-white">50K+</p>
              <p className="text-white/60 text-sm">Reviews</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center">
              <p className="text-3xl font-bold text-white">94%</p>
              <p className="text-white/60 text-sm">Recommend Us</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Testimonials */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {MOCK_TESTIMONIALS.slice(0, 3).map((t) => (
              <div key={t.id} className="card-base p-6 hover:-translate-y-1 transition-all duration-300 relative">
                <Quote className="w-8 h-8 text-primary-200 mb-3" />
                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-lw-text-secondary leading-relaxed mb-4 italic">"{t.content}"</p>
                {t.course && (
                  <p className="text-xs text-primary-500 font-semibold mb-4 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    {t.course}
                  </p>
                )}
                <div className="flex items-center gap-3 pt-4 border-t border-lw-border">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-bold text-lw-text">{t.name}</p>
                    <p className="text-xs text-lw-text-muted">{t.role} @ {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_TESTIMONIALS.slice(3).map((t) => (
              <div key={t.id} className="card-base p-6 hover:-translate-y-1 transition-all duration-300">
                <Quote className="w-8 h-8 text-secondary-200 mb-3" />
                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-lw-text-secondary leading-relaxed mb-4 italic">"{t.content}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-lw-border">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-bold text-lw-text">{t.name}</p>
                    <p className="text-xs text-lw-text-muted">{t.role} @ {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Logos */}
      <section className="py-12 bg-white border-y border-lw-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-lw-text-muted uppercase tracking-wider mb-6">Our learners now work at</p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {['Google', 'Microsoft', 'Apple', 'Amazon', 'Meta', 'Stripe', 'Shopify', 'Airbnb'].map((c) => (
              <span key={c} className="text-xl font-display font-bold text-lw-text-muted hover:text-lw-text transition-colors">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="text-center px-4">
          <h2 className="text-3xl font-display font-bold text-white mb-4">Be Our Next Success Story</h2>
          <p className="text-white/80 mb-6">Join 2 million learners already transforming their careers.</p>
          <SmartCta loggedOutLabel="Start Learning Free Today" showArrow={false} className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-xl" />
        </div>
      </section>
    </div>
  );
}
