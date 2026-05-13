import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import {
  Award, BarChart2, Bell, BookOpen, BriefcaseBusiness, Calendar, CheckCircle, Clock, CreditCard,
  Download, Eye, FileCheck2, FileText, Filter, GraduationCap, MessageSquare, PlusCircle, Save,
  Search, Settings, Shield, Sparkles, Star, Target, TrendingUp, Upload, UserPlus, Users, Video,
  X, Rocket, Flame, Brain, Code2, Handshake, Gauge,
} from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BADGES, MOCK_COURSES } from '@/constants/mockData';

type RouteRole = 'student' | 'instructor' | 'institution' | 'admin';
type ModalState = { title: string; body: string; action?: string } | null;

const enrolledCourses = MOCK_COURSES.filter((course) => course.progress !== undefined);

const activityData = [
  { label: 'Mon', minutes: 45, score: 68 }, { label: 'Tue', minutes: 90, score: 72 },
  { label: 'Wed', minutes: 60, score: 78 }, { label: 'Thu', minutes: 120, score: 81 },
  { label: 'Fri', minutes: 75, score: 86 }, { label: 'Sat', minutes: 150, score: 91 },
  { label: 'Sun', minutes: 30, score: 88 },
];

const roleAccent: Record<RouteRole, string> = {
  student: 'primary',
  instructor: 'accent',
  institution: 'secondary',
  admin: 'slate',
};

const roleIconStyles: Record<Exclude<RouteRole, 'student'>, string> = {
  instructor: 'bg-accent-50 text-accent-500',
  institution: 'bg-secondary-50 text-secondary-500',
  admin: 'bg-slate-100 text-slate-600',
};

const badgeIcons = {
  rocket: Rocket,
  flame: Flame,
  brain: Brain,
  code: Code2,
  handshake: Handshake,
  gauge: Gauge,
};

function PageShell({ title, eyebrow, children, action }: { title: string; eyebrow: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-primary-500">{eyebrow}</p>
          <h1 className="text-2xl font-display font-bold text-lw-text mt-1">{title}</h1>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function DemoModal({ modal, onClose }: { modal: ModalState; onClose: () => void }) {
  if (!modal) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-lw-border animate-scale-in">
        <div className="flex items-center justify-between border-b border-lw-border p-4">
          <h2 className="text-base font-bold text-lw-text">{modal.title}</h2>
          <button onClick={onClose} className="rounded-lg p-2 text-lw-text-muted hover:bg-lw-surface hover:text-lw-text">
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="p-4 text-sm leading-6 text-lw-text-secondary">{modal.body}</p>
        <div className="flex justify-end gap-2 border-t border-lw-border p-4">
          <button onClick={onClose} className="px-4 py-2 rounded-xl border border-lw-border text-sm font-semibold text-lw-text-secondary hover:bg-lw-surface">
            Close
          </button>
          {modal.action && (
            <button
              onClick={() => {
                toast.success(`${modal.action} completed`);
                onClose();
              }}
              className="px-4 py-2 rounded-xl bg-primary-500 text-sm font-semibold text-white hover:bg-primary-600"
            >
              {modal.action}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, sub }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; sub: string }) {
  return (
    <div className="card-base p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-lw-text-muted">{label}</p>
          <p className="text-2xl font-bold text-lw-text mt-1">{value}</p>
          <p className="text-xs font-medium text-green-600 mt-1">{sub}</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center">
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

function StudentCourses() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState<ModalState>(null);
  const visibleCourses = enrolledCourses.filter((course) => {
    const matchesQuery = course.title.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === 'all' || course.category === filter;
    return matchesQuery && matchesFilter;
  });

  return (
    <PageShell
      eyebrow="Student Workspace"
      title="My Courses"
      action={<Link to="/courses" className="btn-primary flex items-center gap-2 text-sm py-2.5"><PlusCircle className="w-4 h-4" /> Browse Courses</Link>}
    >
      <DemoModal modal={modal} onClose={() => setModal(null)} />
      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-4">
          <div className="card-base p-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-lw-text-muted" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search enrolled courses" className="input-base pl-10 py-2.5 text-sm" />
            </div>
            <select value={filter} onChange={(event) => setFilter(event.target.value)} className="input-base py-2.5 text-sm sm:w-56">
              <option value="all">All categories</option>
              <option value="Web Development">Web Development</option>
              <option value="Data Science">Data Science</option>
              <option value="Design">Design</option>
            </select>
          </div>
          <div className="grid xl:grid-cols-2 gap-4">
            {visibleCourses.map((course) => (
              <div key={course.id} className="card-base overflow-hidden">
                <img src={course.thumbnail} alt={course.title} className="h-40 w-full object-cover" />
                <div className="p-5 space-y-4">
                  <div>
                    <p className="text-sm font-bold text-lw-text">{course.title}</p>
                    <p className="text-xs text-lw-text-muted mt-1">{course.instructor} · {course.lessons} lessons · {course.duration}</p>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>Course progress</span>
                      <span className="text-primary-500">{course.progress}%</span>
                    </div>
                    <div className="progress-bar"><div className="progress-fill" style={{ width: `${course.progress}%` }} /></div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => toast.success(`Continuing ${course.title}`)} className="flex-1 rounded-xl bg-primary-500 px-3 py-2 text-xs font-bold text-white hover:bg-primary-600">Continue</button>
                    <button onClick={() => setModal({ title: course.title, body: `${course.description} Next lesson: ${course.modules?.[0]?.lessons?.find((lesson) => !lesson.isCompleted)?.title ?? 'Capstone project'}.`, action: 'Add Reminder' })} className="rounded-xl border border-lw-border px-3 py-2 text-xs font-bold text-lw-text-secondary hover:bg-lw-surface">Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card-base p-5 h-fit">
          <h2 className="text-sm font-bold text-lw-text flex items-center gap-2"><Sparkles className="w-4 h-4 text-secondary-500" /> Study Queue</h2>
          <div className="mt-4 space-y-3">
            {['CSS Grid checkpoint', 'React hooks quiz', 'ML model evaluation lab'].map((item, index) => (
              <button key={item} onClick={() => toast.success(`${item} opened`)} className="w-full text-left rounded-xl bg-lw-surface p-3 hover:bg-primary-50">
                <p className="text-xs font-bold text-lw-text">{index + 1}. {item}</p>
                <p className="text-xs text-lw-text-muted mt-1">{20 + index * 10} min focus block</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function StudentPath() {
  const [completed, setCompleted] = useState(['HTML Foundations', 'CSS Layouts']);
  const milestones = ['HTML Foundations', 'CSS Layouts', 'JavaScript DOM', 'React Components', 'API Integration', 'Portfolio Capstone'];
  const toggle = (item: string) => {
    setCompleted((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item]);
    toast.success('Roadmap progress updated');
  };

  return (
    <PageShell eyebrow="AI Roadmap" title="Learning Path" action={<button onClick={() => toast.success('AI roadmap regenerated')} className="btn-secondary flex items-center gap-2 text-sm py-2.5"><Sparkles className="w-4 h-4" /> Regenerate Path</button>}>
      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        <div className="card-base p-6">
          <h2 className="text-base font-bold text-lw-text mb-5">Frontend Developer Roadmap</h2>
          <div className="space-y-4">
            {milestones.map((milestone, index) => {
              const done = completed.includes(milestone);
              return (
                <button key={milestone} onClick={() => toggle(milestone)} className="w-full flex items-center gap-4 text-left">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${done ? 'bg-green-100 text-green-600' : 'bg-lw-surface text-lw-text-muted'}`}>
                    {done ? <CheckCircle className="w-5 h-5" /> : <span className="text-sm font-bold">{index + 1}</span>}
                  </div>
                  <div className="flex-1 rounded-xl border border-lw-border p-4 hover:border-primary-300">
                    <p className="text-sm font-bold text-lw-text">{milestone}</p>
                    <p className="text-xs text-lw-text-muted mt-1">{done ? 'Completed and added to your skill graph' : 'Recommended next activity available'}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <div className="space-y-4">
          <MetricCard icon={Target} label="Path Completion" value={`${Math.round((completed.length / milestones.length) * 100)}%`} sub="2 milestones this week" />
          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text">Recommended Next Skills</h2>
            <div className="mt-4 space-y-3">
              {['TypeScript basics', 'Testing Library', 'Node API design'].map((skill) => (
                <button key={skill} onClick={() => toast.success(`${skill} added to your plan`)} className="w-full rounded-xl bg-primary-50 p-3 text-left text-xs font-bold text-primary-700 hover:bg-primary-100">{skill}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function StudentLive() {
  const [tab, setTab] = useState<'upcoming' | 'recordings' | 'schedule'>('upcoming');
  const [modal, setModal] = useState<ModalState>(null);
  const sessions = [
    { title: 'Advanced JavaScript Patterns', host: 'Sarah Johnson', time: 'Today, 3:00 PM', seats: 47 },
    { title: 'React Hooks Workshop', host: 'Alex Thompson', time: 'Tomorrow, 2:00 PM', seats: 62 },
    { title: 'Portfolio Review Clinic', host: 'Emma Rodriguez', time: 'Friday, 6:30 PM', seats: 18 },
  ];

  return (
    <PageShell eyebrow="Live Learning" title="Live Classes">
      <DemoModal modal={modal} onClose={() => setModal(null)} />
      <div className="card-base overflow-hidden">
        <div className="flex gap-1 border-b border-lw-border px-5">
          {(['upcoming', 'recordings', 'schedule'] as const).map((value) => (
            <button key={value} onClick={() => setTab(value)} className={`px-4 py-4 text-sm font-bold capitalize border-b-2 ${tab === value ? 'border-primary-500 text-primary-500' : 'border-transparent text-lw-text-muted'}`}>{value}</button>
          ))}
        </div>
        <div className="p-5">
          {tab === 'upcoming' && <div className="grid md:grid-cols-3 gap-4">{sessions.map((session) => (
            <div key={session.title} className="rounded-2xl border border-lw-border bg-lw-surface p-4">
              <Video className="w-8 h-8 text-accent-500 mb-3" />
              <p className="text-sm font-bold text-lw-text">{session.title}</p>
              <p className="text-xs text-lw-text-muted mt-1">{session.host} · {session.time}</p>
              <p className="text-xs text-lw-text-secondary mt-3">{session.seats} classmates registered</p>
              <button onClick={() => setModal({ title: 'Joining live class', body: `${session.title} opens in the demo classroom with chat, Q&A, and lesson notes.`, action: 'Join Class' })} className="mt-4 w-full rounded-xl bg-accent-500 px-3 py-2 text-xs font-bold text-white hover:bg-accent-600">Join</button>
            </div>
          ))}</div>}
          {tab === 'recordings' && <div className="grid md:grid-cols-3 gap-4">{['CSS debugging lab', 'ML office hours', 'Figma prototype review'].map((recording) => (
            <button key={recording} onClick={() => toast.success(`${recording} playback started`)} className="rounded-2xl border border-lw-border p-5 text-left hover:bg-lw-surface"><PlayIcon /> <p className="text-sm font-bold text-lw-text mt-3">{recording}</p><p className="text-xs text-lw-text-muted mt-1">Recording · 58 min</p></button>
          ))}</div>}
          {tab === 'schedule' && <div className="grid md:grid-cols-5 gap-3">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, index) => (
            <div key={day} className="rounded-2xl bg-lw-surface p-4 border border-lw-border"><p className="text-xs font-bold text-lw-text-muted">{day}</p><p className="text-sm font-bold text-lw-text mt-3">{index % 2 ? 'Workshop' : 'Study Hall'}</p><p className="text-xs text-primary-500 mt-1">{2 + index}:00 PM</p></div>
          ))}</div>}
        </div>
      </div>
    </PageShell>
  );
}

function PlayIcon() {
  return <div className="w-11 h-11 rounded-xl bg-accent-50 text-accent-500 flex items-center justify-center"><Video className="w-5 h-5" /></div>;
}

function StudentAssignments() {
  const [selected, setSelected] = useState('Build a To-Do App in React');
  const [submission, setSubmission] = useState('');
  const assignments = [
    { title: 'Build a To-Do App in React', status: 'Pending', grade: '-', feedback: 'Submit GitHub URL and reflection.' },
    { title: 'CSS Animation Challenge', status: 'Draft saved', grade: '-', feedback: 'Add a screen recording before submit.' },
    { title: 'JavaScript Quiz Ch.3', status: 'Graded', grade: '92%', feedback: 'Strong work on array methods. Review closures.' },
  ];
  const active = assignments.find((item) => item.title === selected) ?? assignments[0];

  return (
    <PageShell eyebrow="Coursework" title="Assignments">
      <div className="grid lg:grid-cols-[360px_1fr] gap-6">
        <div className="card-base p-4 space-y-3">
          {assignments.map((assignment) => (
            <button key={assignment.title} onClick={() => setSelected(assignment.title)} className={`w-full text-left rounded-xl p-4 border ${selected === assignment.title ? 'border-primary-300 bg-primary-50' : 'border-lw-border bg-white hover:bg-lw-surface'}`}>
              <p className="text-sm font-bold text-lw-text">{assignment.title}</p>
              <p className="text-xs text-lw-text-muted mt-1">{assignment.status} · Grade {assignment.grade}</p>
            </button>
          ))}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (submission.trim().length < 12) {
              toast.error('Add a longer submission note or link before submitting.');
              return;
            }
            toast.success('Assignment submitted for review');
          }}
          className="card-base p-6 space-y-4"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-lw-text">{active.title}</h2>
              <p className="text-sm text-lw-text-secondary mt-1">{active.feedback}</p>
            </div>
            <span className="badge bg-amber-100 text-amber-700">{active.status}</span>
          </div>
          <textarea value={submission} onChange={(event) => setSubmission(event.target.value)} className="input-base min-h-32" placeholder="Paste your project URL and write a short reflection..." />
          <div className="rounded-xl border border-dashed border-lw-border p-5 text-center">
            <Upload className="w-7 h-7 text-primary-500 mx-auto" />
            <p className="text-sm font-bold text-lw-text mt-2">Upload project file</p>
            <button type="button" onClick={() => toast.info('Demo upload attached: project.zip')} className="mt-2 text-xs font-bold text-primary-500">Choose file</button>
          </div>
          <button className="btn-primary flex items-center gap-2 text-sm py-2.5"><FileCheck2 className="w-4 h-4" /> Submit Assignment</button>
        </form>
      </div>
    </PageShell>
  );
}

function StudentCommunity() {
  const [tab, setTab] = useState<'discussions' | 'groups' | 'mentorship' | 'challenges'>('discussions');
  const content: Record<typeof tab, string[]> = {
    discussions: ['React state management debate', 'How to prepare for frontend interviews', 'Best resources for APIs'],
    groups: ['React Masterclass Study Group', 'ML Beginners Cohort', 'Design Critique Circle'],
    mentorship: ['Frontend career office hours', 'Portfolio review with Emma', 'Mock interview pairings'],
    challenges: ['30-Day Code Sprint', 'No-code prototype weekend', 'Data visualization duel'],
  };

  return (
    <PageShell eyebrow="Peer Network" title="Community" action={<button onClick={() => toast.success('Discussion composer opened')} className="btn-primary text-sm py-2.5">Start Discussion</button>}>
      <div className="card-base overflow-hidden">
        <div className="grid sm:grid-cols-4 border-b border-lw-border">
          {(Object.keys(content) as Array<typeof tab>).map((item) => (
            <button key={item} onClick={() => setTab(item)} className={`p-4 text-sm font-bold capitalize ${tab === item ? 'bg-primary-50 text-primary-600' : 'text-lw-text-muted hover:bg-lw-surface'}`}>{item}</button>
          ))}
        </div>
        <div className="p-5 grid md:grid-cols-3 gap-4">
          {content[tab].map((item, index) => (
            <div key={item} className="rounded-2xl border border-lw-border p-5">
              <MessageSquare className="w-7 h-7 text-secondary-500" />
              <p className="text-sm font-bold text-lw-text mt-3">{item}</p>
              <p className="text-xs text-lw-text-muted mt-2">{12 + index * 17} active members · {index + 2} new posts</p>
              <button onClick={() => toast.success(`${tab === 'discussions' ? 'Reply box' : 'Membership'} opened`)} className="mt-4 rounded-xl bg-secondary-500 px-3 py-2 text-xs font-bold text-white hover:bg-secondary-600">{tab === 'discussions' ? 'Reply' : 'Join'}</button>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

function StudentAchievements() {
  return (
    <PageShell eyebrow="Recognition" title="Achievements">
      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        <div className="card-base p-5">
          <h2 className="text-base font-bold text-lw-text mb-4">Badge Collection</h2>
          <div className="grid sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {BADGES.map((badge) => {
              const BadgeIcon = badgeIcons[badge.icon as keyof typeof badgeIcons] ?? Award;
              return (
              <button key={badge.id} onClick={() => toast.success(`${badge.name} badge details opened`)} className="rounded-2xl bg-lw-surface p-4 text-center hover:bg-primary-50">
                <BadgeIcon className="w-7 h-7 text-primary-500 mx-auto" />
                <p className="text-xs font-bold text-lw-text mt-2">{badge.name}</p>
                <p className="text-xs text-lw-text-muted mt-1">{badge.description}</p>
              </button>
              );
            })}
          </div>
        </div>
        <div className="space-y-4">
          <MetricCard icon={Award} label="Certificates" value="2" sub="1 ready soon" />
          {['UI/UX Design Masterclass', 'JavaScript Foundations'].map((cert) => (
            <div key={cert} className="card-base p-5">
              <p className="text-sm font-bold text-lw-text">{cert}</p>
              <p className="text-xs text-lw-text-muted mt-1">Verified credential · PDF ready</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => toast.success(`${cert} downloaded`)} className="rounded-xl bg-primary-500 px-3 py-2 text-xs font-bold text-white"><Download className="inline w-3 h-3 mr-1" />Download</button>
                <button onClick={() => toast.success('Share link copied')} className="rounded-xl border border-lw-border px-3 py-2 text-xs font-bold text-lw-text-secondary">Share</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

function StudentAnalytics() {
  const [range, setRange] = useState('7 days');
  return (
    <PageShell eyebrow="Learning Intelligence" title="Analytics" action={<select value={range} onChange={(event) => setRange(event.target.value)} className="input-base w-40 py-2.5 text-sm"><option>7 days</option><option>30 days</option><option>90 days</option></select>}>
      <div className="grid md:grid-cols-4 gap-4">
        <MetricCard icon={Clock} label="Focus Time" value="47.5h" sub={`Tracked over ${range}`} />
        <MetricCard icon={TrendingUp} label="Skill Growth" value="+18%" sub="React improving fastest" />
        <MetricCard icon={CheckCircle} label="Completion" value="74%" sub="12 lessons this week" />
        <MetricCard icon={Star} label="Consistency" value="11 days" sub="Current learning streak" />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card-base p-5">
          <h2 className="text-sm font-bold text-lw-text mb-4">Study Minutes</h2>
          <ResponsiveContainer width="100%" height={260}><AreaChart data={activityData}><CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" /><XAxis dataKey="label" /><YAxis /><Tooltip /><Area type="monotone" dataKey="minutes" stroke="#4F46E5" fill="#EEF2FF" /></AreaChart></ResponsiveContainer>
        </div>
        <div className="card-base p-5">
          <h2 className="text-sm font-bold text-lw-text mb-4">Skill Score</h2>
          <ResponsiveContainer width="100%" height={260}><LineChart data={activityData}><CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" /><XAxis dataKey="label" /><YAxis /><Tooltip /><Line type="monotone" dataKey="score" stroke="#06B6D4" strokeWidth={3} /></LineChart></ResponsiveContainer>
        </div>
      </div>
    </PageShell>
  );
}

function StudentSettings() {
  const [name, setName] = useState('Alex Morgan');
  const [email, setEmail] = useState('student@demo.com');
  const [digest, setDigest] = useState(true);
  const [liveAlerts, setLiveAlerts] = useState(true);

  return (
    <PageShell eyebrow="Account" title="Settings">
      <div className="grid lg:grid-cols-2 gap-6">
        <form onSubmit={(event) => { event.preventDefault(); email.includes('@') ? toast.success('Profile saved') : toast.error('Enter a valid email'); }} className="card-base p-6 space-y-4">
          <h2 className="text-base font-bold text-lw-text">Profile Settings</h2>
          <input value={name} onChange={(event) => setName(event.target.value)} className="input-base" placeholder="Full name" required />
          <input value={email} onChange={(event) => setEmail(event.target.value)} className="input-base" placeholder="Email" type="email" required />
          <button className="btn-primary flex items-center gap-2 text-sm py-2.5"><Save className="w-4 h-4" /> Save Profile</button>
        </form>
        <form onSubmit={(event) => { event.preventDefault(); toast.success('Password validation passed in demo'); }} className="card-base p-6 space-y-4">
          <h2 className="text-base font-bold text-lw-text">Password</h2>
          <input className="input-base" placeholder="Current password" type="password" required minLength={6} />
          <input className="input-base" placeholder="New password" type="password" required minLength={8} />
          <button className="btn-secondary text-sm py-2.5">Update Password</button>
        </form>
        <div className="card-base p-6 lg:col-span-2">
          <h2 className="text-base font-bold text-lw-text mb-4">Preferences</h2>
          {[['Weekly learning digest', digest, setDigest], ['Live class reminders', liveAlerts, setLiveAlerts]].map(([label, value, setter]) => (
            <label key={label as string} className="flex items-center justify-between border-b border-lw-border py-4 last:border-0">
              <span className="text-sm font-semibold text-lw-text">{label as string}</span>
              <input type="checkbox" checked={value as boolean} onChange={(event) => { (setter as (next: boolean) => void)(event.target.checked); toast.success('Preference updated'); }} className="h-5 w-5 rounded border-lw-border" />
            </label>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

export function StudentRoutePage() {
  const section = useLocation().pathname.split('/').pop();
  if (section === 'courses') return <StudentCourses />;
  if (section === 'path') return <StudentPath />;
  if (section === 'live') return <StudentLive />;
  if (section === 'assignments') return <StudentAssignments />;
  if (section === 'community') return <StudentCommunity />;
  if (section === 'achievements') return <StudentAchievements />;
  if (section === 'analytics') return <StudentAnalytics />;
  if (section === 'settings') return <StudentSettings />;
  return null;
}

const instructorPages = {
  courses: { title: 'Course Management', icon: BookOpen, rows: ['Web Development Bootcamp', 'React TypeScript Pro', 'CSS Systems Lab'], action: 'Open editor' },
  create: { title: 'Create Course Studio', icon: PlusCircle, rows: ['Curriculum builder', 'Pricing setup', 'Publishing checklist'], action: 'Create module' },
  students: { title: 'Student Performance', icon: Users, rows: ['Aisha Patel · 94%', 'Carlos Mendez · 82%', 'Maya Johnson · 76%'], action: 'Send coaching note' },
  live: { title: 'Live Session Management', icon: Video, rows: ['Today 3 PM · JS Patterns', 'Thu 2 PM · React Performance', 'Fri 6 PM · Office Hours'], action: 'Start session' },
  analytics: { title: 'Instructor Analytics', icon: BarChart2, rows: ['Completion heatmap', 'Lesson drop-off report', 'Rating trends'], action: 'Export report' },
  revenue: { title: 'Revenue Dashboard', icon: CreditCard, rows: ['$6,300 May revenue', '214 new paid enrollments', '4.8% refund rate'], action: 'Download payout' },
  messages: { title: 'Student Messages', icon: MessageSquare, rows: ['Hook question from Aisha', 'Mentorship request from Carlos', 'Feedback request from Maya'], action: 'Reply' },
  settings: { title: 'Instructor Settings', icon: Settings, rows: ['Public instructor profile', 'Payout method', 'Office hour availability'], action: 'Save settings' },
};

const institutionPages = {
  learners: { title: 'Employee & Student Management', icon: Users, rows: ['Alice Cooper · Engineering', 'Bob Martinez · Design', 'Carol Smith · Marketing'], action: 'Invite learners' },
  instructors: { title: 'Internal Instructor Roster', icon: GraduationCap, rows: ['Sarah Johnson · Web', 'Marcus Chen · Data', 'Emma Rodriguez · Design'], action: 'Assign instructor' },
  courses: { title: 'Bulk Course Assignment', icon: BookOpen, rows: ['Compliance Basics · 348 assigned', 'Frontend Path · 124 assigned', 'Leadership Track · 52 assigned'], action: 'Bulk assign' },
  paths: { title: 'Department Learning Paths', icon: Target, rows: ['Engineering onboarding', 'Sales enablement', 'Manager acceleration'], action: 'Edit path' },
  analytics: { title: 'Organization Analytics', icon: BarChart2, rows: ['Engineering 82%', 'Marketing 91%', 'HR 67%'], action: 'Export CSV' },
  org: { title: 'Organization Workspace', icon: BriefcaseBusiness, rows: ['SSO enabled', '5 departments', 'Quarterly goals active'], action: 'Update workspace' },
  billing: { title: 'Institution Billing', icon: CreditCard, rows: ['348 active seats', '$8,700 monthly plan', 'Next invoice May 30'], action: 'Manage seats' },
  settings: { title: 'Organization Settings', icon: Settings, rows: ['Branding', 'Learning policy', 'Manager permissions'], action: 'Save policy' },
};

const adminPages = {
  users: { title: 'User Management', icon: Users, rows: ['Alice Cooper · Student', 'Bob Martinez · Instructor', 'TechCorp · Institution'], action: 'Open user' },
  instructors: { title: 'Instructor Approval Queue', icon: GraduationCap, rows: ['Priya Sharma · Pending', 'Nathan Blake · Documents needed', 'Lisa Park · Approved'], action: 'Approve' },
  courses: { title: 'Course Library Control', icon: BookOpen, rows: ['12,840 published', '48 pending review', '17 policy flags'], action: 'Moderate' },
  moderation: { title: 'Course Moderation', icon: Shield, rows: ['Cloud Architecture · Flagged', 'Marketing 2025 · Review', 'Python Automation · Review'], action: 'Resolve flag' },
  subscriptions: { title: 'Subscription Management', icon: CreditCard, rows: ['Pro Learner · 648,200', 'Elite · 142,800', 'Institution · 892 orgs'], action: 'Edit plan' },
  analytics: { title: 'System Analytics', icon: TrendingUp, rows: ['2.1M active users', '$420K MRR', '99.98% uptime'], action: 'Open report' },
  support: { title: 'Support & Reports', icon: MessageSquare, rows: ['Payment failed · High', 'Certificate missing · Medium', 'Course access · High'], action: 'Resolve ticket' },
  settings: { title: 'Platform Settings', icon: Settings, rows: ['Security rules', 'Feature flags', 'Payment configuration'], action: 'Apply settings' },
};

const pageMaps = { instructor: instructorPages, institution: institutionPages, admin: adminPages };

export function RoleRoutePage({ role }: { role: Exclude<RouteRole, 'student'> }) {
  const location = useLocation();
  const key = location.pathname.split('/').pop() as keyof typeof instructorPages;
  const page = (pageMaps[role] as Record<string, { title: string; icon: React.ComponentType<{ className?: string }>; rows: string[]; action: string }>)[key];
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState<ModalState>(null);
  const [status, setStatus] = useState('active');
  const data = useMemo(() => page?.rows.filter((row) => row.toLowerCase().includes(query.toLowerCase())) ?? [], [page, query]);
  const AccentIcon = page?.icon;

  if (!page || location.pathname.split('/').length <= 3) return null;

  return (
    <PageShell
      eyebrow={`${role} workspace`}
      title={page.title}
      action={<button onClick={() => setModal({ title: page.action, body: `${page.action} opens a realistic ${role} workflow in this frontend demo.`, action: page.action })} className="btn-primary flex items-center gap-2 text-sm py-2.5"><PlusCircle className="w-4 h-4" /> {page.action}</button>}
    >
      <DemoModal modal={modal} onClose={() => setModal(null)} />
      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        <div className="card-base overflow-hidden">
          <div className="flex flex-col sm:flex-row gap-3 border-b border-lw-border p-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-lw-text-muted" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="input-base pl-10 py-2.5 text-sm" placeholder={`Search ${page.title.toLowerCase()}`} />
            </div>
            <select value={status} onChange={(event) => { setStatus(event.target.value); toast.success(`Filtered by ${event.target.value}`); }} className="input-base py-2.5 text-sm sm:w-40">
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="archived">Archived</option>
            </select>
            <button onClick={() => toast.success('Filters applied')} className="rounded-xl border border-lw-border px-4 py-2 text-sm font-semibold text-lw-text-secondary hover:bg-lw-surface"><Filter className="inline h-4 w-4 mr-1" /> Filter</button>
          </div>
          <div className="divide-y divide-lw-border">
            {data.map((row, index) => (
              <div key={row} className="flex items-center gap-4 p-5 hover:bg-lw-surface">
                {AccentIcon && <div className={`h-10 w-10 rounded-xl ${roleIconStyles[role]} flex items-center justify-center`}><AccentIcon className="h-5 w-5" /></div>}
                <div className="flex-1">
                  <p className="text-sm font-bold text-lw-text">{row}</p>
                  <p className="text-xs text-lw-text-muted mt-1">Workflow item #{index + 1} · {status}</p>
                </div>
                <button onClick={() => setModal({ title: row, body: `Detailed ${role} controls for "${row}" are available in this demo drawer.`, action: page.action })} className="rounded-xl bg-primary-50 px-3 py-2 text-xs font-bold text-primary-600 hover:bg-primary-100"><Eye className="inline h-3 w-3 mr-1" /> Open</button>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <MetricCard icon={Users} label="Active Records" value={`${data.length * 42 + 18}`} sub="Live demo dataset" />
          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4">Workflow Health</h2>
            <ResponsiveContainer width="100%" height={170}>
              <PieChart>
                <Pie data={[{ name: 'Done', value: 64 }, { name: 'Pending', value: 24 }, { name: 'Risk', value: 12 }]} dataKey="value" innerRadius={42} outerRadius={70}>
                  {['#4F46E5', '#06B6D4', '#F97316'].map((color) => <Cell key={color} fill={color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <form onSubmit={(event) => { event.preventDefault(); toast.success(`${page.title} form saved`); }} className="card-base p-5 space-y-3">
            <h2 className="text-sm font-bold text-lw-text">Quick Update</h2>
            <input required className="input-base py-2.5 text-sm" placeholder="Title or note" />
            <textarea required className="input-base min-h-20 text-sm" placeholder="Internal update" />
            <button className="w-full rounded-xl bg-primary-500 px-3 py-2 text-xs font-bold text-white hover:bg-primary-600">Save Update</button>
          </form>
        </div>
      </div>
    </PageShell>
  );
}
