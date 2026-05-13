import { Link } from 'react-router-dom';
import { ArrowRight, BarChart2, BookOpen, Building2, GraduationCap, Users, Workflow } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { getDashboardRouteForRole } from '@/lib/navigation';

export default function ForInstitutions() {
  const { user } = useAuth();
  const ctaHref = user ? getDashboardRouteForRole(user.role) : '/login';
  const ctaLabel = user?.role === 'institution' ? 'Open Organization Workspace' : user ? 'Go to Dashboard' : 'Explore Institution Demo';

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-br from-secondary-700 to-primary-600 py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-white/70 text-sm font-bold uppercase tracking-wider">For Institutions</p>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mt-3">Scale learning across your organization</h1>
          <p className="text-white/80 mt-5 max-w-2xl mx-auto">Manage learners, departments, bulk assignments, instructors, and analytics in a dedicated organization workspace.</p>
          <Link to={ctaHref} className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-white text-primary-600 rounded-xl font-bold hover:bg-white/90">
            {ctaLabel} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-3 gap-6">
        {[
          { icon: Building2, title: 'Organization Workspace', desc: 'Centralize teams, learning goals, access rules, and branding.' },
          { icon: Users, title: 'Learner Management', desc: 'Invite employees, assign managers, and organize departments.' },
          { icon: Workflow, title: 'Bulk Assignment', desc: 'Roll out courses and paths by team, cohort, or role.' },
          { icon: BarChart2, title: 'Department Analytics', desc: 'Compare progress, completion rates, and skill growth.' },
          { icon: GraduationCap, title: 'Instructor Network', desc: 'Manage internal instructors and approved expert partners.' },
          { icon: BookOpen, title: 'Custom Paths', desc: 'Create onboarding, compliance, and upskilling tracks.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card-base p-6">
            <div className="w-12 h-12 rounded-2xl bg-secondary-50 text-secondary-600 flex items-center justify-center mb-4">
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
