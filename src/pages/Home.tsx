import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { useState } from 'react';
import type { ComponentType } from 'react';
import {
  ArrowRight, Award, BookOpen, BrainCircuit, BriefcaseBusiness, CheckCircle, ChevronRight, Cloud,
  Code2, Flame, Globe, Megaphone, Palette, Play, Rocket, Shield, Smartphone, Star, TrendingUp,
  Trophy, Users, Zap,
} from 'lucide-react';
import CourseCard from '@/components/features/CourseCard';
import { MOCK_COURSES, MOCK_TESTIMONIALS, CATEGORIES } from '@/constants/mockData';
import heroImg from '@/assets/hero-banner.jpg';
import { useAuth } from '@/hooks/useAuth';
import { getDashboardRouteForRole, getLoggedInCtaLabel } from '@/lib/navigation';
import DemoModal from '@/components/ui/demo-modal';

const categoryIcons = {
  code: Code2,
  chart: BrainCircuit,
  palette: Palette,
  cloud: Cloud,
  megaphone: Megaphone,
  shield: Shield,
  briefcase: BriefcaseBusiness,
  smartphone: Smartphone,
};

export default function Home() {
  const { user } = useAuth();
  const [topicModal, setTopicModal] = useState<typeof CATEGORIES[number] | null>(null);
  const [featureModal, setFeatureModal] = useState<{
    icon: ComponentType<{ className?: string }>;
    title: string;
    desc: string;
    color: string;
  } | null>(null);
  const featuredCourses = MOCK_COURSES.filter(c => c.isFeatured || c.isBestseller).slice(0, 4);
  const featuredTestimonial = MOCK_TESTIMONIALS[0];
  const primaryCta = user ? getDashboardRouteForRole(user.role) : '/signup';
  const primaryLabel = user ? getLoggedInCtaLabel(user.role) : 'Start Learning Free';

  const stats = [
    { value: '2M+', label: 'Active Learners', icon: Users, color: 'text-primary-500' },
    { value: '12K+', label: 'Expert Courses', icon: BookOpen, color: 'text-secondary-500' },
    { value: '95%', label: 'Completion Rate', icon: TrendingUp, color: 'text-accent-500' },
    { value: '500+', label: 'Partner Companies', icon: Award, color: 'text-green-500' },
  ];

  const features = [
    {
      icon: Zap,
      title: 'AI-Powered Learning Paths',
      desc: 'Personalized curriculum that adapts to your pace and fills skill gaps automatically.',
      color: 'bg-primary-50 text-primary-600',
    },
    {
      icon: Play,
      title: 'Live & On-Demand Classes',
      desc: 'Join live sessions with top instructors or learn at your own pace with HD video.',
      color: 'bg-secondary-50 text-secondary-600',
    },
    {
      icon: Award,
      title: 'Gamified Learning',
      desc: 'Earn points, badges, and maintain streaks. Learning has never been this addictive.',
      color: 'bg-accent-50 text-accent-600',
    },
    {
      icon: Globe,
      title: 'Global Community',
      desc: 'Connect with 2M+ learners worldwide, join study groups, and get mentorship.',
      color: 'bg-green-50 text-green-600',
    },
    {
      icon: Shield,
      title: 'Verified Certificates',
      desc: 'Industry-recognized certificates accepted by Google, Microsoft, Amazon & more.',
      color: 'bg-purple-50 text-purple-600',
    },
    {
      icon: TrendingUp,
      title: 'Career Outcomes',
      desc: '87% of learners report career advancement within 6 months of certification.',
      color: 'bg-rose-50 text-rose-600',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-500 overflow-hidden min-h-[90vh] flex items-center">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-mesh-gradient opacity-60" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary-400/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6 border border-white/30">
              <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
              <Rocket className="w-4 h-4" />
              #1 AI-Powered Learning Platform of 2025
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
              Learn Smarter,
              <br />
              <span className="text-accent-300">Not Harder</span>
              <br />
              with AI
            </h1>
            <p className="text-lg text-white/85 leading-relaxed mb-8 max-w-lg">
              LearningWheel uses AI to create your perfect learning path, gamify your progress, 
              and connect you with world-class instructors. Join 2M+ learners transforming their careers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link to={primaryCta} className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-white/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                {primaryLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => toast.info('Video demo is not available in mock data.')}
                className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/60 text-white font-semibold rounded-xl hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                <Play className="w-4 h-4" />
                Watch Demo
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[
                  'photo-1494790108377-be9c29b29330',
                  'photo-1507003211169-0a1dd7228f2d',
                  'photo-1438761681033-6461ffad8d80',
                  'photo-1472099645785-5658abf4ff4e',
                ].map((id) => (
                  <img
                    key={id}
                    src={`https://images.unsplash.com/${id}?w=40&h=40&fit=crop&crop=face`}
                    className="w-9 h-9 rounded-full border-2 border-white object-cover"
                    alt="learner"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-white/80 text-xs mt-0.5">4.9/5 from 50,000+ reviews</p>
              </div>
            </div>
          </div>

          {/* Right — Hero Image + Float Cards */}
          <div className="relative hidden lg:block animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img src={heroImg} alt="LearningWheel Platform" className="w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent" />
            </div>

            {/* Float Cards */}
            <div className="absolute -left-8 top-1/4 glass-card p-3 flex items-center gap-3 animate-float shadow-xl">
              <div className="w-9 h-9 bg-accent-500 rounded-xl flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-lw-text">23-Day Streak!</p>
                <p className="text-xs text-lw-text-muted">Keep it up, Alex</p>
              </div>
            </div>

            <div className="absolute -right-4 bottom-1/4 glass-card p-3 flex items-center gap-3 shadow-xl" style={{ animationDelay: '1s' }}>
              <div className="w-9 h-9 bg-secondary-500 rounded-xl flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-lw-text">Badge Earned!</p>
                <p className="text-xs text-lw-text-muted">Quiz Master</p>
              </div>
            </div>

            <div className="absolute -right-2 top-10 glass-card px-4 py-2 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <p className="text-xs font-semibold text-lw-text">1,247 learners online now</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-b border-lw-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-lw-surface ${stat.color} mb-3`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-3xl font-display font-bold text-lw-text">{stat.value}</p>
                  <p className="text-sm text-lw-text-secondary mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding bg-lw-surface">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">Explore Topics</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-lw-text mt-2">
              Learn Any Skill You Want
            </h2>
            <p className="text-lw-text-secondary mt-3 max-w-xl mx-auto">
              From beginner to expert, explore 1,000+ courses across 20+ categories taught by industry professionals.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {CATEGORIES.map((cat) => {
              const Icon = categoryIcons[cat.icon as keyof typeof categoryIcons] ?? BookOpen;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setTopicModal(cat)}
                  className="card-base p-4 text-center hover:border-primary-300 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className={`w-11 h-11 rounded-2xl ${cat.color} flex items-center justify-center mx-auto mb-3`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-lw-text group-hover:text-primary-500 transition-colors leading-tight">{cat.name}</p>
                  <p className="text-xs text-lw-text-muted mt-0.5">{cat.count} courses</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">Top Picks</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-lw-text mt-2">
                Bestselling Courses
              </h2>
            </div>
            <Link to="/courses" className="flex items-center gap-1.5 text-primary-500 font-semibold text-sm hover:gap-3 transition-all">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section-padding bg-lw-surface">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">Why LearningWheel</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-lw-text mt-2">
              Built for the Future of Learning
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <button key={f.title} type="button" onClick={() => setFeatureModal(f)} className="card-base p-6 hover:-translate-y-1 transition-all duration-300 text-left">
                  <div className={`w-12 h-12 rounded-2xl ${f.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-lw-text mb-2">{f.title}</h3>
                  <p className="text-sm text-lw-text-secondary leading-relaxed">{f.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Learning Path CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh-gradient opacity-40" />
        <div className="relative container-max text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white text-sm mb-6">
            <Zap className="w-4 h-4" />
            AI-Powered Personalization
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            Your Personal AI Learning Coach
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Our AI analyzes your skills, goals, and learning style to build the perfect curriculum just for you. 
            Start in minutes, master anything in weeks.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={user ? getDashboardRouteForRole(user.role) : '/signup'} className="px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-white/90 transition-all shadow-lg">
              {user ? getLoggedInCtaLabel(user.role) : 'Try AI Learning Path Free'}
            </Link>
            <Link to="/features" className="px-8 py-4 border-2 border-white/60 text-white font-semibold rounded-xl hover:bg-white/10 transition-all">
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Highlight */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">Success Stories</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-lw-text mt-2 mb-6">
                Real People, Real Results
              </h2>
              <blockquote className="text-lg text-lw-text leading-relaxed mb-6 italic">
                "{featuredTestimonial.content}"
              </blockquote>
              <div className="flex items-center gap-4">
                <img
                  src={featuredTestimonial.avatar}
                  alt={featuredTestimonial.name}
                  className="w-14 h-14 rounded-2xl object-cover"
                />
                <div>
                  <p className="font-bold text-lw-text">{featuredTestimonial.name}</p>
                  <p className="text-sm text-lw-text-secondary">{featuredTestimonial.role} @ {featuredTestimonial.company}</p>
                  <div className="flex gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
              <Link to="/testimonials" className="inline-flex items-center gap-2 mt-6 text-primary-500 font-semibold hover:gap-3 transition-all">
                Read More Success Stories <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { metric: '87%', label: 'Got promotions or new jobs', color: 'from-primary-500 to-primary-600' },
                { metric: '3.2x', label: 'Average salary increase', color: 'from-secondary-500 to-secondary-600' },
                { metric: '94%', label: 'Would recommend LearningWheel', color: 'from-accent-500 to-accent-600' },
                { metric: '4.9/5', label: 'Average course rating', color: 'from-green-500 to-emerald-600' },
              ].map((item) => (
                <div key={item.label} className={`bg-gradient-to-br ${item.color} p-6 rounded-2xl text-white`}>
                  <p className="text-3xl font-display font-bold">{item.metric}</p>
                  <p className="text-sm text-white/80 mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="section-padding bg-lw-surface">
        <div className="container-max text-center">
          <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">Pricing</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-lw-text mt-2 mb-4">
            Transparent, Flexible Plans
          </h2>
          <p className="text-lw-text-secondary mb-8">Start free, upgrade when ready. Cancel anytime.</p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            {['Free forever starter plan', 'No credit card required', '30-day money-back guarantee'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-lw-text-secondary">
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
          
          <Link to="/pricing" className="btn-primary inline-flex items-center gap-2">
            View All Plans <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-lw-text">
        <div className="container-max text-center">
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            Start Your Learning Journey Today
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Join 2 million learners already accelerating their careers with LearningWheel.
          </p>
          <Link to={user ? getDashboardRouteForRole(user.role) : '/signup'} className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold rounded-xl text-lg hover:opacity-90 transition-opacity shadow-primary hover:shadow-lg hover:-translate-y-0.5 transition-transform">
            {user ? getLoggedInCtaLabel(user.role) : 'Get Started For Free'}
            <ArrowRight className="w-5 h-5" />
          </Link>
          {!user && <p className="text-white/40 text-sm mt-4">No credit card required · Cancel anytime</p>}
        </div>
      </section>
      {topicModal && (
        <DemoModal
          title={topicModal.name}
          eyebrow="Explore Topic"
          onClose={() => setTopicModal(null)}
          footer={
            <div className="flex justify-end">
              <Link to="/courses" onClick={() => setTopicModal(null)} className="btn-primary inline-flex items-center gap-2 text-sm py-2.5">
                View Courses <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          }
        >
          <p className="text-sm leading-6 text-lw-text-secondary">
            Explore {topicModal.count} curated courses, guided projects, live workshops, and assessments in {topicModal.name}.
            This demo topic popup previews the learning tracks before sending you to the full course catalog.
          </p>
          <div className="grid sm:grid-cols-3 gap-3 mt-5">
            {['Beginner path', 'Live workshops', 'Portfolio projects'].map((item) => (
              <div key={item} className="rounded-xl bg-lw-surface p-3 text-sm font-semibold text-lw-text">{item}</div>
            ))}
          </div>
        </DemoModal>
      )}
      {featureModal && (
        <DemoModal
          title={featureModal.title}
          eyebrow="Platform Feature"
          onClose={() => setFeatureModal(null)}
          footer={
            <div className="flex justify-end">
              <Link to={user ? getDashboardRouteForRole(user.role) : '/features'} onClick={() => setFeatureModal(null)} className="btn-primary inline-flex items-center gap-2 text-sm py-2.5">
                {user ? 'Open Workspace' : 'See Feature Details'} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          }
        >
          <p className="text-sm leading-6 text-lw-text-secondary">{featureModal.desc}</p>
          <div className="mt-5 rounded-xl border border-lw-border p-4">
            <p className="text-sm font-bold text-lw-text">Demo behavior</p>
            <p className="text-sm text-lw-text-secondary mt-1">In the full product this feature includes personalized data, saved preferences, and role-specific workflows.</p>
          </div>
        </DemoModal>
      )}
    </div>
  );
}
