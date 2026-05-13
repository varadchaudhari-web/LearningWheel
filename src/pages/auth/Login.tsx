import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { Eye, EyeOff, Zap, Mail, Lock, ArrowRight, Chrome, Github, Sparkles, GraduationCap, BookUser, Building2, Settings, CheckCircle } from 'lucide-react';
import type { UserRole } from '@/types';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showRoleSelect, setShowRoleSelect] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const { login } = useAuth();

  const roles: { role: UserRole; label: string; icon: React.ReactNode; desc: string; color: string }[] = [
    { role: 'student', label: 'Student / Learner', icon: <GraduationCap className="w-5 h-5 text-primary-600" />, desc: 'Personal courses, AI roadmap, assignments, certificates, and study community', color: 'border-primary-300 bg-primary-50' },
    { role: 'instructor', label: 'Instructor', icon: <BookUser className="w-5 h-5 text-accent-600" />, desc: 'Course studio, learner performance, live sessions, grading, and revenue tools', color: 'border-accent-300 bg-accent-50' },
    { role: 'institution', label: 'Institution / Organization', icon: <Building2 className="w-5 h-5 text-secondary-600" />, desc: 'Team learning workspace, departments, bulk assignments, and org analytics', color: 'border-secondary-300 bg-secondary-50' },
    { role: 'admin', label: 'Platform Admin', icon: <Settings className="w-5 h-5 text-slate-600" />, desc: 'User control, instructor approvals, moderation, subscriptions, and system reports', color: 'border-slate-300 bg-slate-50' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setShowRoleSelect(true);
  };

  const handleDemoLogin = () => {
    setShowRoleSelect(true);
  };

  if (forgotPassword) {
    return (
      <div className="min-h-screen pt-16 bg-lw-surface flex items-center justify-center p-4">
        <div className="w-full max-w-md card-base p-8">
          <div className="text-center mb-6">
            <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Mail className="w-7 h-7 text-primary-600" />
            </div>
            <h2 className="text-2xl font-display font-bold text-lw-text">Reset Password</h2>
            <p className="text-sm text-lw-text-secondary mt-1">We'll send a reset link to your email</p>
          </div>
          {resetSent ? (
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <p className="font-semibold text-lw-text mb-1">Reset Link Sent!</p>
              <p className="text-sm text-lw-text-secondary mb-4">Check your inbox for the password reset link.</p>
              <button onClick={() => { setForgotPassword(false); setResetSent(false); }} className="btn-primary text-sm py-2.5 w-full">
                Back to Login
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setResetSent(true); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-lw-text mb-1.5">Email Address</label>
                <input type="email" required placeholder="your@email.com" className="input-base" />
              </div>
              <button type="submit" className="btn-primary w-full">Send Reset Link</button>
              <button type="button" onClick={() => setForgotPassword(false)} className="w-full text-sm text-lw-text-secondary hover:text-primary-500 transition-colors">
                Back to Login
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  if (showRoleSelect) {
    return (
      <div className="min-h-screen pt-16 bg-lw-surface flex items-center justify-center p-4">
        <div className="w-full max-w-lg card-base p-8 animate-scale-in">
          <h2 className="text-2xl font-display font-bold text-lw-text mb-2 text-center">Select Your Role</h2>
          <p className="text-sm text-lw-text-secondary text-center mb-6">Choose your dashboard to continue</p>
          <div className="space-y-3">
            {roles.map(({ role, label, icon, desc, color }) => (
              <button
                key={role}
                onClick={() => login(role)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 ${color} hover:scale-[1.01] transition-all text-left`}
              >
                <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">{icon}</div>
                <div className="flex-1">
                  <p className="font-semibold text-lw-text text-sm">{label}</p>
                  <p className="text-xs text-lw-text-secondary">{desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-lw-text-muted" />
              </button>
            ))}
          </div>
          <button onClick={() => setShowRoleSelect(false)} className="mt-4 text-sm text-lw-text-secondary hover:text-primary-500 w-full text-center transition-colors">
            ← Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-lw-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-primary">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-2xl text-lw-text">
              Learning<span className="text-primary-500">Wheel</span>
            </span>
          </Link>
          <h1 className="text-2xl font-display font-bold text-lw-text">Welcome Back</h1>
          <p className="text-sm text-lw-text-secondary mt-1">Sign in to continue your learning journey</p>
        </div>

        <div className="card-base p-8">
          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button type="button" onClick={() => toast.info('Google sign-in opens the same demo role selector.')} className="flex items-center justify-center gap-2 py-3 px-4 border border-lw-border rounded-xl text-sm font-medium text-lw-text hover:bg-lw-surface transition-colors">
              <Chrome className="w-4 h-4 text-red-500" />
              Google
            </button>
            <button type="button" onClick={() => toast.info('GitHub sign-in opens the same demo role selector.')} className="flex items-center justify-center gap-2 py-3 px-4 border border-lw-border rounded-xl text-sm font-medium text-lw-text hover:bg-lw-surface transition-colors">
              <Github className="w-4 h-4" />
              GitHub
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-lw-border" />
            <span className="text-xs text-lw-text-muted font-medium">OR</span>
            <div className="flex-1 h-px bg-lw-border" />
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-lw-text mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-lw-text-muted" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="input-base pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-lw-text mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-lw-text-muted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-base pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-lw-text-muted hover:text-primary-500"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-lw-border text-primary-500" />
                <span className="text-sm text-lw-text-secondary">Remember me</span>
              </label>
              <button type="button" onClick={() => setForgotPassword(true)} className="text-sm text-primary-500 font-medium hover:underline">
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn-primary w-full py-3.5">
              Sign In to LearningWheel
            </button>
          </form>

          {/* Demo Account */}
          <div className="mt-4 p-4 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl border border-primary-100">
            <p className="text-xs font-semibold text-primary-700 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Have a Demo Account?
            </p>
            <p className="text-xs text-lw-text-secondary mb-3">Try LearningWheel instantly with a pre-built demo account.</p>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2.5 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Continue with Demo Account
            </button>
          </div>

          {/* Mobile OTP */}
          <div className="mt-3 p-4 bg-secondary-50 rounded-xl border border-secondary-100">
            <p className="text-xs font-semibold text-secondary-700 mb-2 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> Login with Mobile OTP
            </p>
            <div className="flex gap-2">
              <input type="tel" placeholder="+1 (555) 000-0000" className="flex-1 px-3 py-2 rounded-lg border border-secondary-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-secondary-500 text-lw-text" />
              <button
                type="button"
                onClick={() => toast.info('This is a demo site, OTP will not work.')}
                className="px-3 py-2 bg-secondary-500 text-white rounded-lg text-xs font-semibold hover:bg-secondary-600 transition-colors"
              >
                Send OTP
              </button>
            </div>
          </div>

          <p className="text-center text-sm text-lw-text-secondary mt-5">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary-500 font-semibold hover:underline">
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
