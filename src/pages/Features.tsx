import { Link } from 'react-router-dom';
import {
  ArrowRight, Award, BarChart2, BookOpen, Bot, Brain, BriefcaseBusiness, CheckCircle, Code, Download,
  Glasses, Globe2, Headphones, Languages, MessageSquare, Play, ShoppingBag, Smartphone, Zap,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getDashboardRouteForRole, getLoggedInCtaLabel } from '@/lib/navigation';
import DemoModal from '@/components/ui/demo-modal';

export default function Features() {
  const { user } = useAuth();
  const [selectedFeature, setSelectedFeature] = useState<{ title: string; desc?: string; label?: string } | null>(null);
  const mainFeatures = [
    {
      category: 'AI Learning Engine',
      icon: Brain,
      color: 'from-primary-500 to-primary-700',
      bgLight: 'bg-primary-50',
      textColor: 'text-primary-600',
      title: 'Your AI-Powered Learning Coach',
      desc: 'Our proprietary AI analyzes your skill level, learning style, and goals to build a personalized curriculum that evolves as you grow.',
      features: ['AI learning path generation', 'Skill gap analysis', 'Smart course recommendations', 'Adaptive assessments', 'Personalized study schedules'],
      image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=500&h=360&fit=crop',
    },
    {
      category: 'Interactive Learning',
      icon: Code,
      color: 'from-secondary-500 to-secondary-700',
      bgLight: 'bg-secondary-50',
      textColor: 'text-secondary-600',
      title: 'Learn by Doing, Not Just Watching',
      desc: 'Embedded coding playgrounds, simulations, flashcards, and interactive quizzes make every concept stick.',
      features: ['In-browser coding playground', 'Interactive quizzes with feedback', 'Spaced-repetition flashcards', 'Lab simulations & exercises', 'Project-based learning'],
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=500&h=360&fit=crop',
    },
    {
      category: 'Live Learning',
      icon: Play,
      color: 'from-accent-500 to-red-500',
      bgLight: 'bg-accent-50',
      textColor: 'text-accent-600',
      title: 'Real-Time Learning with Experts',
      desc: 'Join live video classes, ask questions in real-time, collaborate on whiteboards, and access recordings anytime.',
      features: ['HD live video sessions', 'Real-time Q&A & polls', 'Screen sharing & whiteboard', 'Session recordings', 'Breakout rooms'],
      image: 'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=500&h=360&fit=crop',
    },
    {
      category: 'Gamification',
      icon: Award,
      color: 'from-amber-500 to-orange-600',
      bgLight: 'bg-amber-50',
      textColor: 'text-amber-600',
      title: 'Turn Learning into an Adventure',
      desc: 'Earn XP points, unlock badges, maintain streaks, and compete on leaderboards. Every lesson is a rewarding challenge.',
      features: ['XP points & leveling system', '50+ earnable badges', 'Daily learning streaks', 'Global & peer leaderboards', 'Achievement milestones & rewards'],
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=500&h=360&fit=crop',
    },
  ];

  const additionalFeatures = [
    { icon: MessageSquare, title: 'Community & Mentorship', desc: 'Discussion forums, study groups, and 1-on-1 mentorship channels.', color: 'bg-green-50 text-green-600' },
    { icon: BarChart2, title: 'Deep Analytics', desc: 'Detailed learning dashboards, time tracking, and skill progress charts.', color: 'bg-blue-50 text-blue-600' },
    { icon: BookOpen, title: 'Rich Content Library', desc: 'Video, PDF, audio lessons with AI-generated summaries.', color: 'bg-purple-50 text-purple-600' },
    { icon: Headphones, title: 'AI Tutor Assistant', desc: 'Get instant help from our AI tutor, available 24/7 in every course.', color: 'bg-rose-50 text-rose-600' },
    { icon: Download, title: 'Offline Learning', desc: 'Download lessons and learn without internet on mobile.', color: 'bg-amber-50 text-amber-600' },
    { icon: Zap, title: 'Fast Certificate Delivery', desc: 'Auto-generated verified certificates shared to LinkedIn instantly.', color: 'bg-indigo-50 text-indigo-600' },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-500 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh-gradient opacity-40" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold text-secondary-300 uppercase tracking-wider">Platform Features</span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mt-3 mb-5">
            Everything You Need to Learn & Grow
          </h1>
          <p className="text-lg text-white/80 leading-relaxed">
            From AI learning paths to live classes, gamification to community — LearningWheel has every tool 
            you need to master any skill faster than you thought possible.
          </p>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {mainFeatures.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div key={feature.category} className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 !== 0 ? 'lg:grid-flow-dense' : ''}`}>
                <div className={i % 2 !== 0 ? 'lg:col-start-2' : ''}>
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 ${feature.bgLight} ${feature.textColor} rounded-full text-xs font-semibold mb-4`}>
                    <Icon className="w-3.5 h-3.5" />
                    {feature.category}
                  </div>
                  <h2 className="text-3xl font-display font-bold text-lw-text mb-4">{feature.title}</h2>
                  <p className="text-lw-text-secondary leading-relaxed mb-6">{feature.desc}</p>
                  <ul className="space-y-3">
                    {feature.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-sm font-medium text-lw-text">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={user ? getDashboardRouteForRole(user.role) : '/free-trial'}
                    className={`inline-flex items-center gap-2 mt-6 px-6 py-3 bg-gradient-to-r ${feature.color} text-white font-semibold rounded-xl text-sm hover:opacity-90 transition-opacity shadow-md`}
                  >
                    {user ? getLoggedInCtaLabel(user.role) : 'Try It Free'} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className={i % 2 !== 0 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <img src={feature.image} alt={feature.title} className="w-full h-72 object-cover" />
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-10`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 bg-lw-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-lw-text">And Much More...</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((f) => {
              const Icon = f.icon;
              return (
                <button key={f.title} type="button" onClick={() => setSelectedFeature(f)} className="card-base p-6 hover:-translate-y-1 transition-all duration-300 text-left">
                  <div className={`w-12 h-12 rounded-2xl ${f.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-lw-text mb-2">{f.title}</h3>
                  <p className="text-sm text-lw-text-secondary">{f.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Future Features */}
      <section className="py-16 bg-gradient-to-br from-lw-text to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-primary-400 uppercase tracking-wider bg-primary-900/50 px-3 py-1 rounded-full">Coming Soon</span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mt-4">On Our Roadmap</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: Bot, label: 'AI Tutor 2.0' },
              { icon: Glasses, label: 'VR/AR Learning' },
              { icon: Smartphone, label: 'Offline Mode' },
              { icon: Languages, label: 'Multi-Language' },
              { icon: ShoppingBag, label: 'Skill Marketplace' },
              { icon: BriefcaseBusiness, label: 'Job Placement' },
            ].map((item) => {
              const Icon = item.icon;
              return (
              <button key={item.label} type="button" onClick={() => setSelectedFeature({ title: item.label, desc: 'This roadmap feature is previewed as part of the frontend demo.' })} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center hover:bg-white/15 transition-colors">
                <div className="w-11 h-11 rounded-2xl bg-white/10 text-white flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-sm font-medium text-white/90">{item.label}</p>
              </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">Start Exploring All Features Free</h2>
          <p className="text-white/80 mb-8">No credit card required. Full access to starter plan features.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={user ? getDashboardRouteForRole(user.role) : '/free-trial'} className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-white/90 transition-all shadow-lg">
              {user ? getLoggedInCtaLabel(user.role) : 'Start Free Trial'} <ArrowRight className="w-4 h-4" />
            </Link>
            {!user && (
              <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/60 text-white font-semibold rounded-xl hover:bg-white/10 transition-all">
                Create Account
              </Link>
            )}
          </div>
        </div>
      </section>
      {selectedFeature && (
        <DemoModal
          title={selectedFeature.title}
          eyebrow="Feature Preview"
          onClose={() => setSelectedFeature(null)}
          footer={
            <div className="flex justify-end">
              <Link to={user ? getDashboardRouteForRole(user.role) : '/free-trial'} onClick={() => setSelectedFeature(null)} className="btn-primary inline-flex items-center gap-2 text-sm py-2.5">
                {user ? 'Open Workspace' : 'Try This Feature'} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          }
        >
          <p className="text-sm leading-6 text-lw-text-secondary">
            {selectedFeature.desc ?? 'This feature includes a guided workflow, saved user state, role-based controls, and analytics in the full product demo.'}
          </p>
          <div className="mt-5 grid sm:grid-cols-3 gap-3">
            {['Personalized setup', 'Interactive workflow', 'Progress tracking'].map((item) => (
              <div key={item} className="rounded-xl bg-lw-surface p-3 text-sm font-semibold text-lw-text">{item}</div>
            ))}
          </div>
        </DemoModal>
      )}
    </div>
  );
}
