import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Eye, EyeOff, Zap, Mail, Lock, User, Chrome, Github, Check, ArrowRight, AlertCircle, GraduationCap, BookUser, Building2 } from 'lucide-react';
import type { UserRole } from '@/types';

const SKILLS = ['JavaScript', 'Python', 'React', 'Data Science', 'ML/AI', 'UI/UX Design', 'Cloud', 'Cybersecurity', 'Marketing', 'Business', 'Mobile Dev', 'DevOps'];
const GOALS = ['Career change', 'Get promoted', 'Learn new skills', 'Start a business', 'Academic growth', 'Personal interest'];

export default function Signup() {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const roles: { role: UserRole; label: string; icon: React.ReactNode }[] = [
    { role: 'student', label: 'Student / Learner', icon: <GraduationCap className="w-5 h-5 text-primary-600" /> },
    { role: 'instructor', label: 'Instructor', icon: <BookUser className="w-5 h-5 text-accent-600" /> },
    { role: 'institution', label: 'Institution', icon: <Building2 className="w-5 h-5 text-secondary-600" /> },
  ];

  const toggleSkill = (s: string) => setSelectedSkills(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  const toggleGoal = (g: string) => setSelectedGoals(prev => prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g]);

  const validateStep1 = () => {
    const newErrors: { name?: string; email?: string; password?: string } = {};
    if (!form.name.trim()) newErrors.name = 'Full name is required';
    else if (form.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';
    if (!form.email.trim()) newErrors.email = 'Email address is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Please enter a valid email address';
    if (!form.password.trim()) newErrors.password = 'Password is required';
    else if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleStep1Continue = () => {
    if (validateStep1()) setStep(2);
  };

  const handleComplete = () => {
    toast.success('Registration successful! Welcome to LearningWheel.');
    setRegistrationSuccess(true);
  };

  if (registrationSuccess) {
    return (
      <div className="min-h-screen pt-16 bg-lw-surface flex items-center justify-center p-4">
        <div className="w-full max-w-md card-base p-10 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <Check className="w-8 h-8 text-green-500" />
          </div>
          <h2 className="text-2xl font-display font-bold text-lw-text mb-2">Registration Successful!</h2>
          <p className="text-lw-text-secondary text-sm mb-6">Your LearningWheel account has been created. Please login to continue.</p>
          <Link to="/login" className="btn-primary inline-flex items-center gap-2">
            <ArrowRight className="w-4 h-4" /> Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-lw-surface flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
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

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {[1, 2, 3].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step > s ? 'bg-green-500 text-white' : step === s ? 'bg-primary-500 text-white' : 'bg-lw-border text-lw-text-muted'
                }`}>
                  {step > s ? <Check className="w-4 h-4" /> : s}
                </div>
                {s < 3 && <div className={`w-12 h-0.5 ${step > s ? 'bg-green-500' : 'bg-lw-border'}`} />}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-lw-text-muted mt-1 px-4">
            <span>Account</span>
            <span className="ml-6">Profile</span>
            <span>Interests</span>
          </div>
        </div>

        <div className="card-base p-8 animate-scale-in">
          {step === 1 && (
            <>
              <h2 className="text-2xl font-display font-bold text-lw-text mb-1">Create Your Account</h2>
              <p className="text-sm text-lw-text-secondary mb-6">Join 2M+ learners today — it's free!</p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <button className="flex items-center justify-center gap-2 py-3 px-4 border border-lw-border rounded-xl text-sm font-medium text-lw-text hover:bg-lw-surface transition-colors">
                  <Chrome className="w-4 h-4 text-red-500" />
                  Google
                </button>
                <button className="flex items-center justify-center gap-2 py-3 px-4 border border-lw-border rounded-xl text-sm font-medium text-lw-text hover:bg-lw-surface transition-colors">
                  <Github className="w-4 h-4" />
                  GitHub
                </button>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px bg-lw-border" />
                <span className="text-xs text-lw-text-muted">OR</span>
                <div className="flex-1 h-px bg-lw-border" />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-lw-text mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-lw-text-muted" />
                    <input
                      value={form.name}
                      onChange={e => { setForm({...form, name: e.target.value}); setErrors({...errors, name: undefined}); }}
                      placeholder="Alex Morgan"
                      className={`input-base pl-10 ${errors.name ? 'border-red-400 focus:ring-red-400' : ''}`}
                    />
                  </div>
                  {errors.name && <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1"><AlertCircle className="w-3.5 h-3.5" />{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-lw-text mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-lw-text-muted" />
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => { setForm({...form, email: e.target.value}); setErrors({...errors, email: undefined}); }}
                      placeholder="your@email.com"
                      className={`input-base pl-10 ${errors.email ? 'border-red-400 focus:ring-red-400' : ''}`}
                    />
                  </div>
                  {errors.email && <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1"><AlertCircle className="w-3.5 h-3.5" />{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-lw-text mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-lw-text-muted" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={e => { setForm({...form, password: e.target.value}); setErrors({...errors, password: undefined}); }}
                      placeholder="Create a strong password"
                      className={`input-base pl-10 pr-10 ${errors.password ? 'border-red-400 focus:ring-red-400' : ''}`}
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-lw-text-muted hover:text-primary-500">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1"><AlertCircle className="w-3.5 h-3.5" />{errors.password}</p>}
                </div>
                <p className="text-xs text-lw-text-muted">By signing up, you agree to our <span className="text-primary-500 cursor-pointer">Terms of Service</span> and <span className="text-primary-500 cursor-pointer">Privacy Policy</span>.</p>
                <button onClick={handleStep1Continue} className="btn-primary w-full py-3.5">
                  Continue <ArrowRight className="inline w-4 h-4 ml-1" />
                </button>
              </div>
              <p className="text-center text-sm text-lw-text-secondary mt-4">
                Already have an account? <Link to="/login" className="text-primary-500 font-semibold hover:underline">Sign in</Link>
              </p>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-2xl font-display font-bold text-lw-text mb-1">Set Up Your Profile</h2>
              <p className="text-sm text-lw-text-secondary mb-6">Tell us a bit about yourself so we can personalize your experience.</p>

              <div className="mb-5">
                <label className="block text-sm font-semibold text-lw-text mb-3">I am joining as a...</label>
                <div className="space-y-2.5">
                  {roles.map(({ role, label, icon }) => (
                    <button
                      key={role}
                      onClick={() => setSelectedRole(role)}
                      className={`w-full flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all text-left ${
                        selectedRole === role ? 'border-primary-500 bg-primary-50' : 'border-lw-border hover:border-primary-200'
                      }`}
                    >
                    <div className="w-8 h-8 rounded-lg bg-lw-surface flex items-center justify-center flex-shrink-0">{icon}</div>
                      <span className="text-sm font-medium text-lw-text">{label}</span>
                      {selectedRole === role && <Check className="w-4 h-4 text-primary-500 ml-auto" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-sm font-semibold text-lw-text mb-3">Your Learning Goal(s)</label>
                <div className="flex flex-wrap gap-2">
                  {GOALS.map(g => (
                    <button
                      key={g}
                      onClick={() => toggleGoal(g)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        selectedGoals.includes(g) ? 'bg-primary-500 text-white border-primary-500' : 'border-lw-border text-lw-text-secondary hover:border-primary-300'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={() => setStep(3)} className="btn-primary w-full py-3.5">
                Next: Pick Your Interests <ArrowRight className="inline w-4 h-4 ml-1" />
              </button>
              <button onClick={() => setStep(1)} className="w-full mt-2 text-sm text-lw-text-secondary hover:text-primary-500 transition-colors">
                ← Back
              </button>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="text-2xl font-display font-bold text-lw-text mb-1">Select Your Interests</h2>
              <p className="text-sm text-lw-text-secondary mb-6">Your AI learning path will be built around these. Pick as many as you like!</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {SKILLS.map(s => (
                  <button
                    key={s}
                    onClick={() => toggleSkill(s)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium border-2 transition-all ${
                      selectedSkills.includes(s) ? 'bg-primary-500 text-white border-primary-500 shadow-sm' : 'border-lw-border text-lw-text-secondary hover:border-primary-300'
                    }`}
                  >
                    {selectedSkills.includes(s) && <Check className="inline w-3.5 h-3.5 mr-1" />}
                    {s}
                  </button>
                ))}
              </div>

              <button onClick={handleComplete} className="btn-primary w-full py-3.5 flex items-center justify-center gap-2">
                <Zap className="w-4 h-4" /> Launch My Learning Journey
              </button>
              <button onClick={() => setStep(2)} className="w-full mt-2 text-sm text-lw-text-secondary hover:text-primary-500 transition-colors">
                ← Back
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
