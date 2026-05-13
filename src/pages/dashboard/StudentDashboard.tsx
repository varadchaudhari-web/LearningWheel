import DashboardLayout from '@/components/layout/DashboardLayout';
import { useAuth } from '@/hooks/useAuth';
import { MOCK_COURSES, BADGES } from '@/constants/mockData';
import { BookOpen, Clock, Award, Zap, TrendingUp, Play, Target, Users, Star, CheckCircle, Flame, Brain, MessageSquare, Download, Bookmark, Rocket, Code2, Handshake, Gauge, StickyNote, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { StudentRoutePage } from './DemoDashboardPages';

const activityData = [
  { day: 'Mon', minutes: 45 }, { day: 'Tue', minutes: 90 }, { day: 'Wed', minutes: 60 },
  { day: 'Thu', minutes: 120 }, { day: 'Fri', minutes: 75 }, { day: 'Sat', minutes: 150 }, { day: 'Sun', minutes: 30 },
];

const leaderboardData = [
  { name: 'Priya S.', points: 4820, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=40&h=40&fit=crop&crop=face', rank: 1 },
  { name: 'Carlos M.', points: 4510, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face', rank: 2 },
  { name: 'You', points: 3480, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face', rank: 7 },
];

const badgeIcons = {
  rocket: Rocket,
  flame: Flame,
  brain: Brain,
  code: Code2,
  handshake: Handshake,
  gauge: Gauge,
};

export default function StudentDashboard() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  if (pathname !== '/dashboard/student') {
    return <DashboardLayout><StudentRoutePage /></DashboardLayout>;
  }

  const enrolledCourses = MOCK_COURSES.filter(c => c.progress !== undefined);

  const aiRecommendations = [
    { title: 'JavaScript Deep Dive', reason: 'Based on your Web Dev progress', match: 94, category: 'Web Development' },
    { title: 'React Testing Library', reason: 'Fills your skill gap in Testing', match: 91, category: 'Testing' },
    { title: 'Node.js Backend APIs', reason: 'Next step in your learning path', match: 88, category: 'Backend' },
  ];

  const upcomingClasses = [
    { title: 'Advanced JavaScript Patterns', instructor: 'Sarah Johnson', time: 'Today, 3:00 PM', attendees: 47 },
    { title: 'React Hooks Workshop', instructor: 'Alex Thompson', time: 'Tomorrow, 2:00 PM', attendees: 62 },
  ];

  const assignments = [
    { title: 'Build a To-Do App in React', course: 'Web Dev Bootcamp', due: 'Due in 2 days', status: 'pending' },
    { title: 'CSS Animation Challenge', course: 'Web Dev Bootcamp', due: 'Due in 5 days', status: 'pending' },
    { title: 'JavaScript Quiz Ch.3', course: 'Web Dev Bootcamp', due: 'Submitted', status: 'done' },
  ];

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-primary-600 to-secondary-500 rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute right-0 top-0 w-48 h-full bg-white/10 rounded-l-full" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-5 h-5 text-white" />
              <p className="text-white/80 text-sm">Welcome back,</p>
            </div>
            <h1 className="text-2xl font-display font-bold mb-1">{user?.name}</h1>
            <p className="text-white/70 text-sm">You have <span className="text-white font-semibold">3 lessons</span> left to hit your weekly goal!</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-1.5 bg-white/20 px-3 py-1.5 rounded-full text-sm">
                <Flame className="w-4 h-4 text-amber-300" />
                <span className="font-bold">{user?.streak} day streak</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/20 px-3 py-1.5 rounded-full text-sm">
                <Zap className="w-4 h-4 text-yellow-300" />
                <span className="font-bold">{user?.points?.toLocaleString()} XP</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/20 px-3 py-1.5 rounded-full text-sm">
                <Star className="w-4 h-4 text-yellow-300" />
                <span className="font-bold">Level {user?.level}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: BookOpen, label: 'Courses Enrolled', value: '3', sub: '+1 this month', color: 'text-primary-500', bg: 'bg-primary-50' },
            { icon: Clock, label: 'Hours Learned', value: '47.5', sub: '8.2h this week', color: 'text-secondary-500', bg: 'bg-secondary-50' },
            { icon: CheckCircle, label: 'Lessons Done', value: '124', sub: '12 this week', color: 'text-green-500', bg: 'bg-green-50' },
            { icon: Award, label: 'Certificates', value: '2', sub: '1 in progress', color: 'text-accent-500', bg: 'bg-accent-50' },
          ].map(({ icon: Icon, label, value, sub, color, bg }) => (
            <div key={label} className="stat-card">
              <div className={`w-10 h-10 rounded-xl ${bg} ${color} flex items-center justify-center`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-lw-text">{value}</p>
                <p className="text-xs font-medium text-lw-text-secondary">{label}</p>
                <p className="text-xs text-green-600 font-medium">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Continue Learning */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-base font-bold text-lw-text flex items-center gap-2">
              <Play className="w-4 h-4 text-primary-500" /> Continue Learning
            </h2>
            {enrolledCourses.map(course => (
              <div key={course.id} className="card-base p-4 flex gap-4 hover:border-primary-200 transition-colors">
                <img src={course.thumbnail} alt={course.title} className="w-20 h-14 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-lw-text truncate">{course.title}</p>
                  <p className="text-xs text-lw-text-muted mb-2">{course.instructor}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 progress-bar">
                      <div className="progress-fill" style={{ width: `${course.progress}%` }} />
                    </div>
                    <span className="text-xs font-semibold text-primary-500 w-8">{course.progress}%</span>
                  </div>
                </div>
                <Link to={`/courses/${course.id}`} className="flex-shrink-0 w-9 h-9 bg-primary-100 hover:bg-primary-500 rounded-xl flex items-center justify-center transition-colors group">
                  <Play className="w-4 h-4 text-primary-600 group-hover:text-white ml-0.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-5">
            {/* AI Skill Gap */}
            <div className="card-base p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-sm font-bold text-lw-text">AI Skill Analysis</h3>
              </div>
              <div className="space-y-3">
                {[
                  { skill: 'JavaScript', level: 72, color: '#4F46E5' },
                  { skill: 'React', level: 58, color: '#06B6D4' },
                  { skill: 'CSS/Design', level: 85, color: '#F97316' },
                  { skill: 'Backend', level: 30, color: '#8B5CF6' },
                ].map(({ skill, level, color }) => (
                  <div key={skill}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-lw-text">{skill}</span>
                      <span className="text-lw-text-muted">{level}%</span>
                    </div>
                    <div className="h-1.5 bg-lw-border rounded-full">
                      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${level}%`, backgroundColor: color }} />
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2 bg-primary-50 text-primary-600 rounded-xl text-xs font-semibold hover:bg-primary-100 transition-colors">
                View Full Skill Report →
              </button>
            </div>

            {/* Badges */}
            <div className="card-base p-5">
              <h3 className="text-sm font-bold text-lw-text mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-accent-500" /> Recent Badges
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {BADGES.slice(0, 6).map(badge => {
                  const BadgeIcon = badgeIcons[badge.icon as keyof typeof badgeIcons] ?? Award;
                  return (
                  <div key={badge.id} className="flex flex-col items-center gap-1 p-2 bg-lw-surface rounded-xl hover:bg-primary-50 transition-colors cursor-pointer" title={badge.description}>
                    <BadgeIcon className="w-5 h-5 text-primary-500" />
                    <span className="text-xs text-lw-text-muted text-center leading-tight">{badge.name}</span>
                  </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Activity Chart */}
        <div className="card-base p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-lw-text flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary-500" /> Weekly Activity
            </h2>
            <span className="text-xs text-lw-text-muted">570 min this week</span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={activityData}>
              <defs>
                <linearGradient id="colorMinutes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '12px' }} />
              <Area type="monotone" dataKey="minutes" stroke="#4F46E5" strokeWidth={2.5} fill="url(#colorMinutes)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* AI Recommendations */}
          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <Brain className="w-4 h-4 text-secondary-500" /> AI Recommendations
            </h2>
            <div className="space-y-3">
              {aiRecommendations.map((rec) => (
                <div key={rec.title} className="p-3 bg-lw-surface rounded-xl hover:bg-primary-50 transition-colors cursor-pointer border border-transparent hover:border-primary-200">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-primary-500 bg-primary-50 px-2 py-0.5 rounded-md">{rec.category}</span>
                    <span className="text-xs font-bold text-green-600">{rec.match}% match</span>
                  </div>
                  <p className="text-xs font-semibold text-lw-text">{rec.title}</p>
                  <p className="text-xs text-lw-text-muted mt-0.5">{rec.reason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Live Classes */}
          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <Play className="w-4 h-4 text-accent-500" /> Live Classes
            </h2>
            <div className="space-y-3">
              {upcomingClasses.map((cls) => (
                <div key={cls.title} className="p-3 bg-lw-surface rounded-xl border border-lw-border">
                  <p className="text-xs font-semibold text-lw-text mb-1">{cls.title}</p>
                  <p className="text-xs text-lw-text-muted">{cls.instructor}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-accent-600 font-semibold">{cls.time}</span>
                    <div className="flex items-center gap-1 text-xs text-lw-text-muted">
                      <Users className="w-3 h-3" />
                      <span>{cls.attendees}</span>
                    </div>
                  </div>
                  <button className="w-full mt-2 py-1.5 bg-accent-500 text-white rounded-lg text-xs font-semibold hover:bg-accent-600 transition-colors">
                    Join Class
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Assignments */}
          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <Target className="w-4 h-4 text-primary-500" /> Assignments
            </h2>
            <div className="space-y-3">
              {assignments.map((a) => (
                <div key={a.title} className="p-3 bg-lw-surface rounded-xl border border-lw-border flex items-start gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${a.status === 'done' ? 'bg-green-100' : 'bg-amber-100'}`}>
                    {a.status === 'done' ? <CheckCircle className="w-3.5 h-3.5 text-green-600" /> : <Clock className="w-3.5 h-3.5 text-amber-600" />}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-lw-text">{a.title}</p>
                    <p className="text-xs text-lw-text-muted">{a.course}</p>
                    <span className={`text-xs font-medium ${a.status === 'done' ? 'text-green-600' : 'text-amber-600'}`}>{a.due}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leaderboard + Community */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-accent-500" /> Weekly Leaderboard
            </h2>
            <div className="space-y-3">
              {leaderboardData.map((entry) => (
                <div key={entry.name} className={`flex items-center gap-3 p-3 rounded-xl ${entry.name === 'You' ? 'bg-primary-50 border border-primary-200' : 'bg-lw-surface'}`}>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${entry.rank === 1 ? 'bg-amber-400 text-white' : entry.rank === 2 ? 'bg-slate-300 text-white' : 'bg-lw-border text-lw-text-muted'}`}>
                    {entry.rank}
                  </span>
                  <img src={entry.avatar} alt={entry.name} className="w-8 h-8 rounded-full object-cover" />
                  <span className="flex-1 text-sm font-semibold text-lw-text">{entry.name}</span>
                  <span className="text-sm font-bold text-accent-600">{entry.points.toLocaleString()} XP</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-secondary-500" /> Community
            </h2>
            <div className="space-y-3">
              {[
                { title: 'Study Group: React Masterclass', members: 24, tag: 'Web Dev', color: 'bg-primary-50 text-primary-700' },
                { title: 'Challenge: 30-Day Code Sprint', members: 142, tag: 'Challenge', color: 'bg-accent-50 text-accent-700' },
                { title: 'Mentorship: Frontend Career', members: 8, tag: 'Mentorship', color: 'bg-green-50 text-green-700' },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-3 p-3 bg-lw-surface rounded-xl hover:bg-primary-50 transition-colors cursor-pointer">
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-lw-text">{item.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`badge text-xs ${item.color}`}>{item.tag}</span>
                      <span className="text-xs text-lw-text-muted">{item.members} members</span>
                    </div>
                  </div>
                  <button className="text-xs text-primary-500 font-semibold">Join</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notes & Resources */}
        <div className="card-base p-5">
          <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-primary-500" /> Notes & Bookmarks
          </h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { title: 'React Hooks Notes', course: 'Web Dev Bootcamp', date: 'May 12', type: 'note' },
              { title: 'CSS Grid Cheatsheet', course: 'Web Dev Bootcamp', date: 'May 10', type: 'bookmark' },
              { title: 'JS Array Methods', course: 'Web Dev Bootcamp', date: 'May 8', type: 'note' },
            ].map((item) => (
              <div key={item.title} className="p-3 bg-amber-50 rounded-xl border border-amber-100 hover:border-amber-300 transition-colors cursor-pointer">
                <div className="flex items-center gap-2 mb-1">
                  {item.type === 'note' ? <StickyNote className="w-4 h-4 text-amber-600" /> : <Bookmark className="w-4 h-4 text-amber-600" />}
                  <span className="text-xs font-semibold text-lw-text">{item.title}</span>
                </div>
                <p className="text-xs text-lw-text-muted">{item.course} · {item.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certificate Screen */}
        <div className="card-base p-5 bg-gradient-to-br from-primary-50 to-secondary-50 border-primary-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-lw-text flex items-center gap-2">
              <Award className="w-4 h-4 text-accent-500" /> Certificates
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-5 border-2 border-primary-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-bl-3xl" />
              <div className="relative">
                <Award className="w-8 h-8 text-accent-500 mb-2" />
                <p className="text-sm font-bold text-lw-text">UI/UX Design Masterclass</p>
                <p className="text-xs text-lw-text-muted mt-1">Issued: March 15, 2025</p>
                <div className="flex items-center gap-2 mt-3">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-500 text-white rounded-lg text-xs font-semibold hover:bg-primary-600 transition-colors">
                    <Download className="w-3 h-3" /> Download
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary-500 text-white rounded-lg text-xs font-semibold hover:bg-secondary-600 transition-colors">
                    Share
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 border-2 border-dashed border-lw-border flex flex-col items-center justify-center text-center gap-2">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <Target className="w-5 h-5 text-primary-500" />
              </div>
              <p className="text-sm font-semibold text-lw-text">Web Dev Bootcamp</p>
              <div className="progress-bar w-full">
                <div className="progress-fill" style={{ width: '65%' }} />
              </div>
              <p className="text-xs text-lw-text-muted">65% complete — keep going!</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
