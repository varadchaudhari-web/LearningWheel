import { Link } from 'react-router-dom';
import { ArrowRight, BarChart2, BookOpen, CreditCard, Users, Video } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { getDashboardRouteForRole } from '@/lib/navigation';

export default function ForInstructors() {
  const { user } = useAuth();
  const ctaHref = user ? getDashboardRouteForRole(user.role) : '/login';
  const ctaLabel = user?.role === 'instructor' ? 'Open Instructor Workspace' : user ? 'Go to Dashboard' : 'Explore Instructor Demo';

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-br from-accent-600 to-red-500 py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-white/70 text-sm font-bold uppercase tracking-wider">For Instructors</p>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mt-3">Teach, manage, and grow on LearningWheel</h1>
          <p className="text-white/80 mt-5 max-w-2xl mx-auto">Create courses, run live sessions, review assignments, and track revenue from one polished teaching workspace.</p>
          <Link to={ctaHref} className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-white text-accent-600 rounded-xl font-bold hover:bg-white/90">
            {ctaLabel} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-3 gap-6">
        {[
          { icon: BookOpen, title: 'Course Studio', desc: 'Build modules, lessons, quizzes, and launch-ready course pages.' },
          { icon: Users, title: 'Student Insights', desc: 'Track performance, completion risk, and engagement patterns.' },
          { icon: Video, title: 'Live Sessions', desc: 'Schedule workshops, manage attendance, and publish recordings.' },
          { icon: BarChart2, title: 'Content Analytics', desc: 'See lesson drop-off, ratings, and learning outcomes.' },
          { icon: CreditCard, title: 'Revenue Tools', desc: 'Monitor enrollments, payouts, subscriptions, and refunds.' },
          { icon: BookOpen, title: 'Assignment Review', desc: 'Grade submissions, share feedback, and manage rubrics.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card-base p-6">
            <div className="w-12 h-12 rounded-2xl bg-accent-50 text-accent-600 flex items-center justify-center mb-4">
              <Icon className="w-6 h-6" />
            </div>
            <h2 className="font-bold text-lw-text">{title}</h2>
            <p className="text-sm text-lw-text-secondary mt-2">{desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
