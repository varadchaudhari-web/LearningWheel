import DashboardLayout from '@/components/layout/DashboardLayout';
import { Users, BookOpen, DollarSign, TrendingUp, Shield, AlertTriangle, CheckCircle, XCircle, Eye, BarChart2, Globe, Settings, Search, Filter, Bell, Palette, LockKeyhole, CreditCard } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { RoleRoutePage } from './DemoDashboardPages';

const platformGrowth = [
  { month: 'Jan', users: 1420000, revenue: 280000 }, { month: 'Feb', users: 1550000, revenue: 312000 },
  { month: 'Mar', users: 1680000, revenue: 336000 }, { month: 'Apr', users: 1820000, revenue: 364000 },
  { month: 'May', users: 1950000, revenue: 390000 }, { month: 'Jun', users: 2100000, revenue: 420000 },
];

const pendingCourses = [
  { title: 'Advanced Python Automation', instructor: 'James Park', category: 'Programming', submitted: 'May 10', status: 'review' },
  { title: 'Social Media Marketing 2025', instructor: 'Priya Sharma', category: 'Marketing', submitted: 'May 11', status: 'review' },
  { title: 'Cloud Architecture on GCP', instructor: 'Nathan Blake', category: 'Cloud', submitted: 'May 12', status: 'flagged' },
];

const supportTickets = [
  { user: 'Alice C.', issue: 'Payment failed — Pro subscription', priority: 'high', time: '30m ago' },
  { user: 'Bob M.', issue: 'Certificate not downloading', priority: 'medium', time: '1h ago' },
  { user: 'Carol S.', issue: 'Unable to access course after purchase', priority: 'high', time: '2h ago' },
  { user: 'David L.', issue: 'Login issue — forgot email', priority: 'low', time: '3h ago' },
];

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState<'users' | 'courses' | 'subs' | 'support'>('users');
  const { pathname } = useLocation();
  if (pathname !== '/dashboard/admin') {
    return <DashboardLayout><RoleRoutePage role="admin" /></DashboardLayout>;
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white/60 text-xs">Platform Administration</p>
              <h1 className="text-xl font-display font-bold">Admin Control Center</h1>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 mt-3">
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full text-xs">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              All systems operational
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full text-xs">
              <Globe className="w-3 h-3" />
              2,107,450 active users
            </div>
            <div className="flex items-center gap-amber-400 bg-amber-400/20 px-3 py-1.5 rounded-full text-xs text-amber-300">
              <AlertTriangle className="w-3 h-3 mr-1.5" />
              3 pending course reviews
            </div>
          </div>
        </div>

        {/* Platform Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Users, label: 'Total Users', value: '2.1M', sub: '+12,450 this week', color: 'text-primary-500', bg: 'bg-primary-50' },
            { icon: BookOpen, label: 'Published Courses', value: '12,840', sub: '48 pending review', color: 'text-secondary-500', bg: 'bg-secondary-50' },
            { icon: DollarSign, label: 'MRR', value: '$420K', sub: '+14.8% MoM', color: 'text-green-500', bg: 'bg-green-50' },
            { icon: TrendingUp, label: 'Completion Rate', value: '78%', sub: '+3% this month', color: 'text-accent-500', bg: 'bg-accent-50' },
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

        {/* Platform Growth Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-primary-500" /> Platform User Growth
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={platformGrowth}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '12px' }} formatter={(v: number) => [`${(v / 1000000).toFixed(2)}M`, 'Users']} />
                <Area type="monotone" dataKey="users" stroke="#4F46E5" strokeWidth={2.5} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-green-500" /> Revenue Trend
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={platformGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}K`} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '12px' }} formatter={(v: number) => [`$${(v / 1000).toFixed(0)}K`, 'Revenue']} />
                <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2.5} dot={{ fill: '#10B981', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Management Sections */}
        <div className="card-base overflow-hidden">
          <div className="flex items-center border-b border-lw-border px-5 gap-1">
            {[
              { key: 'users', label: 'User Management', icon: Users },
              { key: 'courses', label: 'Course Moderation', icon: BookOpen },
              { key: 'subs', label: 'Subscriptions', icon: DollarSign },
              { key: 'support', label: 'Support Tickets', icon: AlertTriangle },
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveSection(key as any)}
                className={`flex items-center gap-1.5 py-4 px-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
                  activeSection === key ? 'border-primary-500 text-primary-500' : 'border-transparent text-lw-text-secondary hover:text-lw-text'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>

          {activeSection === 'users' && (
            <div className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative flex-1 max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-lw-text-muted" />
                  <input placeholder="Search users..." className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-lw-border bg-lw-surface focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <button className="flex items-center gap-1.5 px-3 py-2 border border-lw-border rounded-xl text-sm text-lw-text-secondary hover:bg-lw-surface transition-colors">
                  <Filter className="w-4 h-4" /> Filter
                </button>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-lw-text-muted uppercase tracking-wider border-b border-lw-border">
                    <th className="text-left pb-3 font-semibold">User</th>
                    <th className="text-left pb-3 font-semibold hidden sm:table-cell">Role</th>
                    <th className="text-left pb-3 font-semibold hidden md:table-cell">Joined</th>
                    <th className="text-left pb-3 font-semibold hidden lg:table-cell">Plan</th>
                    <th className="text-left pb-3 font-semibold">Status</th>
                    <th className="text-left pb-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-lw-border">
                  {[
                    { name: 'Alice Cooper', email: 'alice@example.com', role: 'Student', joined: 'Jan 2025', plan: 'Pro', status: 'active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face' },
                    { name: 'Bob Martinez', email: 'bob@example.com', role: 'Instructor', joined: 'Feb 2025', plan: 'Elite', status: 'active', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face' },
                    { name: 'Carol Smith', email: 'carol@example.com', role: 'Student', joined: 'Mar 2025', plan: 'Starter', status: 'suspended', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face' },
                    { name: 'David Lee', email: 'david@techcorp.edu', role: 'Institution', joined: 'Apr 2025', plan: 'Institution', status: 'active', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face' },
                  ].map((u) => (
                    <tr key={u.name} className="hover:bg-lw-surface transition-colors">
                      <td className="py-3">
                        <div className="flex items-center gap-2.5">
                          <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                          <div>
                            <p className="text-sm font-semibold text-lw-text">{u.name}</p>
                            <p className="text-xs text-lw-text-muted hidden sm:block">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 hidden sm:table-cell"><span className="badge bg-primary-50 text-primary-600 text-xs">{u.role}</span></td>
                      <td className="py-3 text-xs text-lw-text-secondary hidden md:table-cell">{u.joined}</td>
                      <td className="py-3 hidden lg:table-cell"><span className="badge bg-accent-50 text-accent-600 text-xs">{u.plan}</span></td>
                      <td className="py-3">
                        <span className={`badge text-xs ${u.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 hover:bg-primary-50 rounded-lg transition-colors" title="View"><Eye className="w-3.5 h-3.5 text-primary-500" /></button>
                          <button className="p-1.5 hover:bg-red-50 rounded-lg transition-colors" title="Suspend"><XCircle className="w-3.5 h-3.5 text-red-400" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeSection === 'courses' && (
            <div className="p-5">
              <p className="text-sm font-semibold text-lw-text mb-4">Pending Review ({pendingCourses.length})</p>
              <div className="space-y-3">
                {pendingCourses.map((c) => (
                  <div key={c.title} className={`p-4 rounded-xl border flex items-start gap-4 ${c.status === 'flagged' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${c.status === 'flagged' ? 'bg-red-100' : 'bg-amber-100'}`}>
                      {c.status === 'flagged' ? <AlertTriangle className="w-4 h-4 text-red-500" /> : <Eye className="w-4 h-4 text-amber-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-lw-text">{c.title}</p>
                      <p className="text-xs text-lw-text-muted">{c.instructor} · {c.category} · Submitted {c.submitted}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button className="flex items-center gap-1 px-3 py-1.5 bg-green-500 text-white rounded-lg text-xs font-semibold hover:bg-green-600 transition-colors">
                        <CheckCircle className="w-3 h-3" /> Approve
                      </button>
                      <button className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs font-semibold hover:bg-red-600 transition-colors">
                        <XCircle className="w-3 h-3" /> Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'subs' && (
            <div className="p-5">
              <div className="grid sm:grid-cols-4 gap-4 mb-6">
                {[
                  { plan: 'Starter (Free)', count: '1,284,500', color: 'bg-slate-50 border-slate-200' },
                  { plan: 'Pro Learner', count: '648,200', color: 'bg-primary-50 border-primary-200' },
                  { plan: 'Elite', count: '142,800', color: 'bg-accent-50 border-accent-200' },
                  { plan: 'Institution', count: '892 orgs', color: 'bg-secondary-50 border-secondary-200' },
                ].map(s => (
                  <div key={s.plan} className={`p-4 rounded-xl border ${s.color}`}>
                    <p className="text-xs font-semibold text-lw-text-secondary">{s.plan}</p>
                    <p className="text-xl font-bold text-lw-text mt-1">{s.count}</p>
                  </div>
                ))}
              </div>
              <div className="card-base p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                <p className="text-sm font-bold text-lw-text mb-1 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  Monthly Recurring Revenue: <span className="text-green-600">$420,000</span>
                </p>
                <p className="text-xs text-lw-text-secondary">Annual Run Rate: $5.04M · Growth: +14.8% MoM</p>
              </div>
            </div>
          )}

          {activeSection === 'support' && (
            <div className="p-5 space-y-3">
              {supportTickets.map((t) => (
                <div key={t.user} className="flex items-center gap-4 p-4 bg-lw-surface rounded-xl hover:bg-white transition-colors border border-lw-border">
                  <div className={`w-2 h-8 rounded-full flex-shrink-0 ${t.priority === 'high' ? 'bg-red-500' : t.priority === 'medium' ? 'bg-amber-400' : 'bg-green-400'}`} />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-lw-text">{t.issue}</p>
                    <p className="text-xs text-lw-text-muted">{t.user} · {t.time}</p>
                  </div>
                  <span className={`badge text-xs ${t.priority === 'high' ? 'bg-red-100 text-red-600' : t.priority === 'medium' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'}`}>
                    {t.priority}
                  </span>
                  <button className="text-xs text-primary-500 font-semibold px-3 py-1.5 bg-primary-50 rounded-xl hover:bg-primary-100 transition-colors">
                    Resolve
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Platform Settings Quick Access */}
        <div className="card-base p-5">
          <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
            <Settings className="w-4 h-4 text-lw-text-muted" /> Platform Quick Settings
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { icon: Bell, title: 'Email Templates', desc: 'Edit system emails', action: 'Configure' },
              { icon: Palette, title: 'Platform Branding', desc: 'Colors, logo & theme', action: 'Customize' },
              { icon: LockKeyhole, title: 'Security Settings', desc: '2FA, SSO, sessions', action: 'Manage' },
              { icon: CreditCard, title: 'Payment Config', desc: 'Stripe, currencies', action: 'Settings' },
            ].map((s) => {
              const Icon = s.icon;
              return (
              <div key={s.title} className="p-4 bg-lw-surface rounded-xl border border-lw-border hover:border-primary-300 transition-colors cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-sm font-semibold text-lw-text mt-2">{s.title}</p>
                <p className="text-xs text-lw-text-muted">{s.desc}</p>
                <button className="text-xs text-primary-500 font-semibold mt-2 hover:underline">{s.action} →</button>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
