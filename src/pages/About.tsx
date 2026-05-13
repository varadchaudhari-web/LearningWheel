
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Heart, Zap, Globe, CheckCircle, TrendingUp } from 'lucide-react';
import aboutImg from '@/assets/about-banner.jpg';
import SmartCta from '@/components/common/SmartCta';

export default function About() {
  const values = [
    { icon: Target, title: 'Mission-Driven', desc: 'We believe quality education should be accessible to everyone, everywhere. Our AI removes barriers, not adds them.', color: 'bg-primary-50 text-primary-600' },
    { icon: Heart, title: 'Learner-First', desc: 'Every feature we build starts with a simple question: does this make the learner more successful? If not, we don\'t ship it.', color: 'bg-rose-50 text-rose-600' },
    { icon: Zap, title: 'Innovation Always', desc: 'We invest 40% of revenue back into R&D. From AI tutors to VR classrooms, we are shaping the future of education.', color: 'bg-accent-50 text-accent-600' },
    { icon: Globe, title: 'Global Community', desc: 'With learners in 150+ countries, we celebrate diversity and build tools that work for every culture, language, and learning style.', color: 'bg-secondary-50 text-secondary-600' },
  ];

  const milestones = [
    { year: '2019', title: 'Founded in San Francisco', desc: 'Started with a team of 8 passionate educators and engineers.' },
    { year: '2020', title: '100K Learners', desc: 'Crossed 100,000 enrolled students across 60 countries during the global shift to online education.' },
    { year: '2021', title: 'AI Engine Launch', desc: 'Released our proprietary AI learning path engine, revolutionizing personalized education.' },
    { year: '2022', title: 'Series B — $45M Raised', desc: 'Secured Series B funding to expand globally and enhance our technology platform.' },
    { year: '2023', title: '1 Million Learners', desc: 'Reached 1M active learners with 500+ courses across 20 categories.' },
    { year: '2024', title: 'Institution Platform', desc: 'Launched the Institution dashboard, enabling 200+ organizations to manage corporate learning.' },
    { year: '2025', title: '2M+ Community', desc: 'Today, over 2 million learners and 5,000+ instructors trust LearningWheel for education.' },
  ];

  const partners = [
    'Google', 'Microsoft', 'Amazon', 'Apple', 'Meta', 'Stripe', 'Airbnb', 'Shopify'
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-700 to-primary-500 py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={aboutImg} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/70 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-secondary-300 uppercase tracking-wider">Our Story</span>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mt-3 mb-6">
              Redefining How the World Learns
            </h1>
            <p className="text-lg text-white/80 leading-relaxed">
              LearningWheel was born from a simple frustration: great education shouldn't depend on where you live, 
              how much you earn, or what school you attended. We built the platform we wish had existed.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">Who We Are</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-lw-text mt-2 mb-6">
                A Platform Built by Learners, for Learners
              </h2>
              <p className="text-lw-text-secondary leading-relaxed mb-4">
                LearningWheel is an AI-powered educational technology company headquartered in San Francisco, 
                with offices in London, Singapore, and Bangalore. We partner with universities, Fortune 500 companies, 
                and independent instructors to deliver transformative learning experiences at scale.
              </p>
              <p className="text-lw-text-secondary leading-relaxed mb-6">
                Our platform combines the latest in artificial intelligence with proven pedagogical frameworks to create 
                learning journeys that are personal, engaging, and outcomes-focused. We don't just teach skills — 
                we accelerate careers and unlock potential.
              </p>
              <div className="space-y-3">
                {[
                  '150+ countries reached',
                  '2M+ active learners',
                  '5,000+ certified instructors',
                  '500+ corporate partners',
                  '35+ industry certifications',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-sm font-medium text-lw-text">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=450&fit=crop"
                alt="LearningWheel Team"
                className="rounded-2xl shadow-2xl w-full object-cover"
              />
              <div className="absolute -bottom-6 -left-6 card-base p-5 max-w-xs shadow-xl">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-8 h-8 text-primary-500" />
                  <div>
                    <p className="font-bold text-lw-text">87%</p>
                    <p className="text-xs text-lw-text-muted">Career advancement rate</p>
                  </div>
                </div>
                <p className="text-xs text-lw-text-secondary">Learners who report meaningful career progress within 6 months</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-lw-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">What Drives Us</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-lw-text mt-2">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="card-base p-6 hover:-translate-y-1 transition-all duration-300">
                  <div className={`w-12 h-12 rounded-2xl ${v.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-lw-text mb-2">{v.title}</h3>
                  <p className="text-sm text-lw-text-secondary leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">Our Journey</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-lw-text mt-2">
              From Startup to Global Platform
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-lw-border lg:-translate-x-px" />
            <div className="space-y-8">
              {milestones.map((milestone, i) => (
                <div key={milestone.year} className={`relative flex items-start gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className="hidden lg:block lg:w-1/2" />
                  <div className="absolute left-4 lg:left-1/2 w-3 h-3 rounded-full bg-primary-500 -translate-x-1.5 mt-1.5 ring-4 ring-primary-100" />
                  <div className={`pl-12 lg:pl-0 lg:w-1/2 ${i % 2 === 0 ? 'lg:pl-8' : 'lg:pr-8'}`}>
                    <div className="card-base p-5">
                      <span className="text-xs font-bold text-primary-500 bg-primary-50 px-2 py-1 rounded-md">{milestone.year}</span>
                      <h3 className="text-base font-bold text-lw-text mt-2 mb-1">{milestone.title}</h3>
                      <p className="text-sm text-lw-text-secondary">{milestone.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 bg-lw-surface border-y border-lw-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-lw-text-muted uppercase tracking-wider mb-8">
            Trusted by learners from
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {partners.map((p) => (
              <span key={p} className="text-xl font-display font-bold text-lw-text-muted hover:text-lw-text transition-colors cursor-default">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
            Join Our Global Learning Community
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Whether you're a learner, instructor, or institution — there's a place for you on LearningWheel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <SmartCta loggedOutLabel="Start Learning Today" className="px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-white/90 transition-all shadow-lg inline-flex items-center gap-2" />
            <Link to="/contact" className="px-8 py-4 border-2 border-white/60 text-white font-semibold rounded-xl hover:bg-white/10 transition-all">
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
