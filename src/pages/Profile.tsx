import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import {
  Award,
  Bell,
  BookOpen,
  CheckCircle,
  Clock,
  LayoutDashboard,
  LockKeyhole,
  Mail,
  Save,
  Shield,
  User,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { getDashboardRoute } from '@/lib/auth';

export default function Profile() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [classAlerts, setClassAlerts] = useState(true);

  if (!user) {
    return (
      <div className="min-h-screen pt-16 bg-lw-surface flex items-center justify-center px-4">
        <div className="card-base p-8 max-w-md text-center">
          <div className="w-14 h-14 rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center mx-auto mb-4">
            <User className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-display font-bold text-lw-text">Profile</h1>
          <p className="text-sm text-lw-text-secondary mt-2">Sign in to view and manage your LearningWheel profile.</p>
          <Link to="/login" className="btn-primary inline-flex mt-6 text-sm py-2.5">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-lw-surface">
      <section className="bg-gradient-to-r from-primary-700 to-secondary-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-5">
              <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white/30" />
              <div>
                <p className="text-white/70 text-sm capitalize">{user.role} profile</p>
                <h1 className="text-3xl font-display font-bold text-white">{user.name}</h1>
                <p className="text-white/80 text-sm mt-1">{user.email}</p>
              </div>
            </div>
            <Link
              to={getDashboardRoute(user.role)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-primary-600 text-sm font-bold hover:bg-white/90 transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              Back to Dashboard
            </Link>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-[340px_1fr] gap-6">
          <aside className="space-y-4">
            <div className="card-base p-5">
              <h2 className="text-sm font-bold text-lw-text mb-4">Account Overview</h2>
              <div className="space-y-3">
                {[
                  { icon: BookOpen, label: 'Active Courses', value: user.role === 'student' ? '3' : '8' },
                  { icon: Award, label: 'Certificates', value: user.role === 'student' ? '2' : '24' },
                  { icon: Clock, label: 'Learning Streak', value: `${user.streak ?? 0} days` },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 rounded-xl bg-lw-surface p-3">
                    <div className="w-9 h-9 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-lw-text-muted">{label}</p>
                      <p className="text-sm font-bold text-lw-text">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-base p-5">
              <h2 className="text-sm font-bold text-lw-text mb-3">Security</h2>
              <div className="flex items-start gap-3 rounded-xl bg-green-50 p-3 text-green-700">
                <Shield className="w-5 h-5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-bold">Account protected</p>
                  <p className="text-xs mt-1">Demo account security checks are enabled.</p>
                </div>
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!email.includes('@')) {
                  toast.error('Please enter a valid email address.');
                  return;
                }
                toast.success('Profile saved successfully');
              }}
              className="card-base p-6 space-y-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <User className="w-5 h-5 text-primary-500" />
                <h2 className="text-lg font-bold text-lw-text">Profile Details</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-lw-text mb-1.5">Full Name</label>
                  <input value={name} onChange={(event) => setName(event.target.value)} className="input-base" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-lw-text mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-lw-text-muted" />
                    <input value={email} onChange={(event) => setEmail(event.target.value)} className="input-base pl-10" type="email" required />
                  </div>
                </div>
              </div>
              <button className="btn-primary inline-flex items-center gap-2 text-sm py-2.5">
                <Save className="w-4 h-4" />
                Save Profile
              </button>
            </form>

            <div className="grid md:grid-cols-2 gap-6">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  toast.success('Password settings validated in demo mode');
                }}
                className="card-base p-6 space-y-4"
              >
                <div className="flex items-center gap-2">
                  <LockKeyhole className="w-5 h-5 text-secondary-500" />
                  <h2 className="text-base font-bold text-lw-text">Password</h2>
                </div>
                <input className="input-base" type="password" placeholder="Current password" required minLength={6} />
                <input className="input-base" type="password" placeholder="New password" required minLength={8} />
                <button className="btn-secondary text-sm py-2.5">Update Password</button>
              </form>

              <div className="card-base p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Bell className="w-5 h-5 text-accent-500" />
                  <h2 className="text-base font-bold text-lw-text">Notifications</h2>
                </div>
                {[
                  ['Weekly progress digest', weeklyDigest, setWeeklyDigest],
                  ['Live class reminders', classAlerts, setClassAlerts],
                ].map(([label, value, setter]) => (
                  <label key={label as string} className="flex items-center justify-between border-b border-lw-border py-4 last:border-0">
                    <span className="text-sm font-semibold text-lw-text">{label as string}</span>
                    <input
                      type="checkbox"
                      checked={value as boolean}
                      onChange={(event) => {
                        (setter as (next: boolean) => void)(event.target.checked);
                        toast.success('Preference updated');
                      }}
                      className="h-5 w-5 rounded border-lw-border text-primary-500"
                    />
                  </label>
                ))}
                <div className="mt-4 flex items-center gap-2 text-xs text-green-600">
                  <CheckCircle className="w-4 h-4" />
                  Notification preferences are active.
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
