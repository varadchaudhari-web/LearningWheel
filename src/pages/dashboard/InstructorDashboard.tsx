import DashboardLayout from '@/components/layout/DashboardLayout';
import { useAuth } from '@/hooks/useAuth';
import { MOCK_COURSES } from '@/constants/mockData';
import { BookOpen, Users, DollarSign, TrendingUp, Star, PlusCircle, BarChart2, Eye, Clock, Video, MessageSquare, Calendar } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { RoleRoutePage } from './DemoDashboardPages';

const revenueData = [
  { month: 'Jan', revenue: 3200 }, { month: 'Feb', revenue: 4100 }, { month: 'Mar', revenue: 3800 },
  { month: 'Apr', revenue: 5200 }, { month: 'May', revenue: 4900 }, { month: 'Jun', revenue: 6300 },
];
const enrollmentData = [
  { week: 'W1', students: 42 }, { week: 'W2', students: 58 }, { week: 'W3', students: 47 },
  { week: 'W4', students: 71 }, { week: 'W5', students: 63 }, { week: 'W6', students: 89 },
];

export default function InstructorDashboard() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  if (pathname !== '/dashboard/instructor') {
    return <DashboardLayout><RoleRoutePage role="instructor" /></DashboardLayout>;
  }

  const myCourses = MOCK_COURSES.slice(0, 3);

  const messages = [
    { student: 'Aisha P.', msg: 'Question about React hooks in Module 3', time: '10m ago', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face' },
    { student: 'Carlos M.', msg: 'Can we schedule a 1:1 mentorship session?', time: '1h ago', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face' },
    { student: 'Maya J.', msg: 'Assignment feedback request', time: '3h ago', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=40&h=40&fit=crop&crop=face' },
  ];

  const upcomingSessions = [
    { title: 'Advanced JavaScript Patterns', date: 'Today, 3:00 PM', enrolled: 47, duration: '90 min' },
    { title: 'React Performance Workshop', date: 'Thu, May 15 — 2:00 PM', enrolled: 62, duration: '60 min' },
  ];

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Welcome */}
        <div className="bg-gradient-to-r from-accent-500 to-red-500 rounded-2xl p-6 text-white">
          <p className="text-white/80 text-sm mb-1">Instructor Dashboard</p>
          <h1 className="text-2xl font-display font-bold">{user?.name}</h1>
          <p className="text-white/70 text-sm mt-1">Your courses have helped <span className="text-white font-bold">42,850</span> students this year. Excellent progress.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: BookOpen, label: 'Total Courses', value: '8', sub: '2 in draft', color: 'text-accent-500', bg: 'bg-accent-50' },
            { icon: Users, label: 'Total Students', value: '42,850', sub: '+328 this week', color: 'text-primary-500', bg: 'bg-primary-50' },
            { icon: DollarSign, label: 'Total Revenue', value: '$27,340', sub: '$6,300 this month', color: 'text-green-500', bg: 'bg-green-50' },
            { icon: Star, label: 'Avg Rating', value: '4.9', sub: 'Across all courses', color: 'text-amber-500', bg: 'bg-amber-50' },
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

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-green-500" /> Monthly Revenue
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '12px' }} />
                <Bar dataKey="revenue" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-primary-500" /> New Enrollments
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={enrollmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '12px' }} />
                <Line type="monotone" dataKey="students" stroke="#06B6D4" strokeWidth={2.5} dot={{ fill: '#06B6D4', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* My Courses */}
          <div className="lg:col-span-2 card-base p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-lw-text flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-accent-500" /> My Courses
              </h2>
              <button className="flex items-center gap-1.5 text-xs text-primary-500 font-semibold bg-primary-50 px-3 py-1.5 rounded-xl hover:bg-primary-100 transition-colors">
                <PlusCircle className="w-3.5 h-3.5" /> New Course
              </button>
            </div>
            <div className="space-y-3">
              {myCourses.map((course) => (
                <div key={course.id} className="flex items-center gap-4 p-3 bg-lw-surface rounded-xl hover:bg-primary-50 transition-colors">
                  <img src={course.thumbnail} alt={course.title} className="w-16 h-11 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-lw-text truncate">{course.title}</p>
                    <div className="flex items-center gap-3 mt-0.5 text-xs text-lw-text-muted">
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" />{course.students.toLocaleString()} students</span>
                      <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400" />{course.rating}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-bold text-green-600">${(course.price * course.students * 0.02).toFixed(0)}</p>
                    <p className="text-xs text-lw-text-muted">revenue</p>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-2 hover:bg-white rounded-lg transition-colors"><Eye className="w-4 h-4 text-lw-text-muted hover:text-primary-500" /></button>
                    <button className="p-2 hover:bg-white rounded-lg transition-colors"><BarChart2 className="w-4 h-4 text-lw-text-muted hover:text-primary-500" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-secondary-500" /> Student Messages
              <span className="ml-auto badge bg-red-100 text-red-600 text-xs">3 new</span>
            </h2>
            <div className="space-y-3">
              {messages.map((m) => (
                <div key={m.student} className="flex gap-3 p-3 bg-lw-surface rounded-xl hover:bg-primary-50 transition-colors cursor-pointer">
                  <img src={m.avatar} alt={m.student} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-lw-text">{m.student}</p>
                    <p className="text-xs text-lw-text-secondary truncate">{m.msg}</p>
                    <p className="text-xs text-lw-text-muted mt-0.5">{m.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content Scheduling + Live Sessions */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <Video className="w-4 h-4 text-accent-500" /> Upcoming Live Sessions
            </h2>
            <div className="space-y-3">
              {upcomingSessions.map((s) => (
                <div key={s.title} className="p-4 bg-accent-50 rounded-xl border border-accent-100">
                  <p className="text-sm font-semibold text-lw-text mb-1">{s.title}</p>
                  <div className="flex items-center justify-between text-xs text-lw-text-muted">
                    <span className="flex items-center gap-1 text-accent-600 font-medium"><Calendar className="w-3 h-3" />{s.date}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" />{s.enrolled} enrolled</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{s.duration}</span>
                  </div>
                  <button className="w-full mt-3 py-2 bg-accent-500 text-white rounded-xl text-xs font-bold hover:bg-accent-600 transition-colors">
                    Start Session
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary-500" /> Content Performance
            </h2>
            <div className="space-y-3">
              {[
                { title: 'Introduction to React', views: 12840, completion: 78, rating: 4.9 },
                { title: 'JavaScript ES6+', views: 8920, completion: 85, rating: 4.8 },
                { title: 'CSS Flexbox Mastery', views: 6450, completion: 92, rating: 4.7 },
              ].map((item) => (
                <div key={item.title} className="p-3 bg-lw-surface rounded-xl">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-xs font-semibold text-lw-text flex-1">{item.title}</p>
                    <span className="text-xs font-bold text-amber-500 ml-2 flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400" />{item.rating}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-lw-text-muted">
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{item.views.toLocaleString()}</span>
                    <div className="flex-1">
                      <div className="flex justify-between mb-0.5">
                        <span>Completion</span>
                        <span className="font-semibold text-primary-500">{item.completion}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${item.completion}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
