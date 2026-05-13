import DashboardLayout from '@/components/layout/DashboardLayout';
import { Users, BookOpen, TrendingUp, Award, PlusCircle, Building2, Target, BarChart2, CheckCircle, Clock, Search } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { RoleRoutePage } from './DemoDashboardPages';

const deptData = [
  { dept: 'Engineering', completion: 82 }, { dept: 'Design', completion: 74 },
  { dept: 'Marketing', completion: 91 }, { dept: 'HR', completion: 67 },
  { dept: 'Sales', completion: 55 }, { dept: 'Product', completion: 88 },
];
const skillData = [
  { name: 'Technical', value: 45, color: '#4F46E5' },
  { name: 'Soft Skills', value: 25, color: '#06B6D4' },
  { name: 'Leadership', value: 20, color: '#F97316' },
  { name: 'Compliance', value: 10, color: '#10B981' },
];

const learners = [
  { name: 'Alice Cooper', dept: 'Engineering', progress: 78, courses: 3, status: 'active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face' },
  { name: 'Bob Martinez', dept: 'Design', progress: 92, courses: 2, status: 'active', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face' },
  { name: 'Carol Smith', dept: 'Marketing', progress: 45, courses: 1, status: 'inactive', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face' },
  { name: 'David Lee', dept: 'HR', progress: 61, courses: 4, status: 'active', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face' },
];

export default function InstitutionDashboard() {
  const [searchUser, setSearchUser] = useState('');
  const [activeTab, setActiveTab] = useState<'learners' | 'paths' | 'instructors'>('learners');
  const { pathname } = useLocation();
  if (pathname !== '/dashboard/institution') {
    return <DashboardLayout><RoleRoutePage role="institution" /></DashboardLayout>;
  }

  const filteredLearners = learners.filter(l => l.name.toLowerCase().includes(searchUser.toLowerCase()));

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Welcome */}
        <div className="bg-gradient-to-r from-secondary-600 to-primary-600 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white/70 text-xs">Organization</p>
              <h1 className="text-xl font-display font-bold">TechCorp University</h1>
            </div>
          </div>
          <p className="text-white/70 text-sm mt-2">
            Your team's average completion rate is <span className="text-white font-bold">76%</span> — 
            <span className="text-secondary-300 font-bold"> +12%</span> from last month!
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Users, label: 'Total Learners', value: '348', sub: '12 added this week', color: 'text-primary-500', bg: 'bg-primary-50' },
            { icon: BookOpen, label: 'Active Courses', value: '24', sub: '5 custom courses', color: 'text-secondary-500', bg: 'bg-secondary-50' },
            { icon: TrendingUp, label: 'Avg Completion', value: '76%', sub: '+12% this month', color: 'text-green-500', bg: 'bg-green-50' },
            { icon: Award, label: 'Certificates Issued', value: '182', sub: '28 this month', color: 'text-accent-500', bg: 'bg-accent-50' },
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
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-primary-500" /> Department Completion Rates
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={deptData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis dataKey="dept" type="category" tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} width={80} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '12px' }} />
                <Bar dataKey="completion" fill="#4F46E5" radius={[0, 6, 6, 0]} label={{ position: 'right', fontSize: 11, fill: '#475569', formatter: (v: number) => `${v}%` }} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card-base p-5">
            <h2 className="text-sm font-bold text-lw-text mb-4 flex items-center gap-2">
              <Target className="w-4 h-4 text-secondary-500" /> Skill Distribution
            </h2>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={skillData} dataKey="value" cx="50%" cy="50%" innerRadius={40} outerRadius={75} paddingAngle={3}>
                  {skillData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {skillData.map(s => (
                <div key={s.name} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="flex-1 text-lw-text-secondary">{s.name}</span>
                  <span className="font-semibold text-lw-text">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs: Learners / Paths / Instructors */}
        <div className="card-base overflow-hidden">
          <div className="flex items-center border-b border-lw-border px-5">
            {(['learners', 'paths', 'instructors'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-4 text-sm font-semibold border-b-2 transition-colors capitalize ${
                  activeTab === tab ? 'border-primary-500 text-primary-500' : 'border-transparent text-lw-text-secondary hover:text-lw-text'
                }`}
              >
                {tab}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-3 py-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-lw-text-muted" />
                <input
                  type="text"
                  value={searchUser}
                  onChange={e => setSearchUser(e.target.value)}
                  placeholder="Search..."
                  className="pl-8 pr-3 py-2 text-xs rounded-xl border border-lw-border bg-lw-surface focus:outline-none focus:ring-2 focus:ring-primary-500 w-40"
                />
              </div>
              <button className="flex items-center gap-1.5 text-xs text-white font-semibold bg-primary-500 px-3 py-2 rounded-xl hover:bg-primary-600 transition-colors">
                <PlusCircle className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          {activeTab === 'learners' && (
            <div className="p-5">
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-lw-text-muted uppercase tracking-wider">
                    <th className="text-left pb-3 font-semibold">Learner</th>
                    <th className="text-left pb-3 font-semibold hidden sm:table-cell">Department</th>
                    <th className="text-left pb-3 font-semibold hidden md:table-cell">Progress</th>
                    <th className="text-left pb-3 font-semibold hidden lg:table-cell">Courses</th>
                    <th className="text-left pb-3 font-semibold">Status</th>
                    <th className="text-left pb-3 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-lw-border">
                  {filteredLearners.map((l) => (
                    <tr key={l.name} className="hover:bg-lw-surface transition-colors">
                      <td className="py-3 flex items-center gap-3">
                        <img src={l.avatar} alt={l.name} className="w-8 h-8 rounded-full object-cover" />
                        <span className="text-sm font-medium text-lw-text">{l.name}</span>
                      </td>
                      <td className="py-3 text-xs text-lw-text-secondary hidden sm:table-cell">{l.dept}</td>
                      <td className="py-3 hidden md:table-cell">
                        <div className="flex items-center gap-2">
                          <div className="progress-bar w-24">
                            <div className="progress-fill" style={{ width: `${l.progress}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-primary-500">{l.progress}%</span>
                        </div>
                      </td>
                      <td className="py-3 text-xs text-lw-text-secondary hidden lg:table-cell">{l.courses} active</td>
                      <td className="py-3">
                        <span className={`badge text-xs ${l.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                          {l.status}
                        </span>
                      </td>
                      <td className="py-3">
                        <button className="text-xs text-primary-500 font-semibold hover:underline">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'paths' && (
            <div className="p-5">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { name: 'Frontend Developer Path', courses: 8, enrolled: 124, completion: 68, color: 'bg-primary-50 border-primary-200' },
                  { name: 'Data Analyst Track', courses: 6, enrolled: 87, completion: 74, color: 'bg-secondary-50 border-secondary-200' },
                  { name: 'Leadership & Management', courses: 5, enrolled: 52, completion: 81, color: 'bg-green-50 border-green-200' },
                  { name: 'Digital Marketing Essentials', courses: 4, enrolled: 63, completion: 77, color: 'bg-accent-50 border-accent-200' },
                ].map((path) => (
                  <div key={path.name} className={`p-4 rounded-xl border ${path.color}`}>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-bold text-lw-text">{path.name}</p>
                      <button className="text-xs text-primary-500 font-semibold">Edit</button>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-lw-text-muted mb-3">
                      <span>{path.courses} courses</span>
                      <span>·</span>
                      <span><Users className="inline w-3 h-3 mr-1" />{path.enrolled} enrolled</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${path.completion}%` }} />
                    </div>
                    <p className="text-xs text-primary-500 font-semibold mt-1">{path.completion}% avg completion</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'instructors' && (
            <div className="p-5">
              <div className="space-y-3">
                {[
                  { name: 'Dr. Sarah Johnson', expertise: 'Web Development', courses: 3, students: 248, status: 'active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face' },
                  { name: 'Marcus Chen', expertise: 'Data Science', courses: 2, students: 184, status: 'active', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face' },
                  { name: 'Emma Rodriguez', expertise: 'UI/UX Design', courses: 2, students: 156, status: 'pending', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face' },
                ].map((inst) => (
                  <div key={inst.name} className="flex items-center gap-4 p-4 bg-lw-surface rounded-xl hover:bg-primary-50 transition-colors">
                    <img src={inst.avatar} alt={inst.name} className="w-10 h-10 rounded-xl object-cover" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-lw-text">{inst.name}</p>
                      <p className="text-xs text-lw-text-muted">{inst.expertise}</p>
                    </div>
                    <div className="hidden sm:flex items-center gap-4 text-xs text-lw-text-secondary">
                      <span>{inst.courses} courses</span>
                      <span>{inst.students} students</span>
                    </div>
                    <span className={`badge text-xs ${inst.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {inst.status}
                    </span>
                    <button className="text-xs text-primary-500 font-semibold">Manage</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
