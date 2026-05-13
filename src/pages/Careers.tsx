import { Link } from 'react-router-dom';
import { Briefcase, MapPin, Clock, ArrowRight, Users, Zap, Heart } from 'lucide-react';

const JOBS = [
  { title: 'Senior Frontend Engineer', dept: 'Engineering', location: 'San Francisco / Remote', type: 'Full-time', posted: '3 days ago' },
  { title: 'AI/ML Product Manager', dept: 'Product', location: 'Remote', type: 'Full-time', posted: '1 week ago' },
  { title: 'Curriculum Designer', dept: 'Content', location: 'Remote', type: 'Full-time', posted: '5 days ago' },
  { title: 'Growth Marketing Lead', dept: 'Marketing', location: 'New York / Remote', type: 'Full-time', posted: '2 days ago' },
  { title: 'Customer Success Manager', dept: 'Support', location: 'Remote', type: 'Full-time', posted: '1 week ago' },
  { title: 'Backend Engineer (Node.js)', dept: 'Engineering', location: 'Austin / Remote', type: 'Full-time', posted: '4 days ago' },
];

const PERKS = [
  { icon: Zap, title: 'Unlimited Learning', desc: 'Full access to all LearningWheel courses for every employee' },
  { icon: Heart, title: 'Health & Wellness', desc: 'Comprehensive health, dental, vision, and mental wellness stipend' },
  { icon: Users, title: 'Remote-First Culture', desc: 'Work from anywhere with flexible hours and async collaboration' },
  { icon: Briefcase, title: 'Equity & Impact', desc: 'Competitive equity package — grow with the company you build' },
];

export default function Careers() {
  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-r from-primary-700 to-primary-500 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-display font-bold text-white mb-3">Join Our Mission</h1>
          <p className="text-white/80 text-lg">Help us make world-class education accessible to everyone. We're building the future of learning.</p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-display font-bold text-lw-text text-center mb-10">Why Work at LearningWheel</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PERKS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card-base p-6 text-center">
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-bold text-lw-text text-sm mb-2">{title}</h3>
                <p className="text-xs text-lw-text-secondary leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-display font-bold text-lw-text mb-2">Open Positions</h2>
          <p className="text-lw-text-secondary text-sm mb-8">{JOBS.length} open roles across engineering, product, and more.</p>
          <div className="space-y-3">
            {JOBS.map(job => (
              <div key={job.title} className="card-base p-5 flex items-center gap-4 hover:border-primary-200 hover:-translate-y-0.5 transition-all duration-200">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-5 h-5 text-primary-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-lw-text">{job.title}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-lw-text-muted">
                    <span className="badge bg-primary-50 text-primary-600">{job.dept}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
                    <span>Posted {job.posted}</span>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-xl text-sm font-semibold hover:bg-primary-600 transition-colors flex-shrink-0">
                  Apply <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-white mb-3">Don't See Your Role?</h2>
          <p className="text-white/80 mb-6 text-sm">We're always looking for exceptional people. Send us your story.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-bold rounded-xl hover:bg-white/90 transition-colors shadow">
            Get In Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
