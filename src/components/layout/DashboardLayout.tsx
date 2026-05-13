import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import {
  LayoutDashboard, BookOpen, BarChart2, Users, Settings,
  Bell, Search, Menu, X, ChevronDown, LogOut, Globe,
  Zap, Award, MessageSquare, PlusCircle, FileText,
  Building2, Shield, TrendingUp, Video, Target, Star,
  Home, HelpCircle, CreditCard, User
} from 'lucide-react';
import type { UserRole } from '@/types';

interface SidebarItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  badge?: string | number;
}

const SIDEBAR_ITEMS: Record<UserRole, SidebarItem[]> = {
  student: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/student' },
    { icon: BookOpen, label: 'My Courses', href: '/dashboard/student/courses' },
    { icon: Target, label: 'Learning Path', href: '/dashboard/student/path' },
    { icon: Video, label: 'Live Classes', href: '/dashboard/student/live' },
    { icon: FileText, label: 'Assignments', href: '/dashboard/student/assignments' },
    { icon: MessageSquare, label: 'Community', href: '/dashboard/student/community' },
    { icon: Award, label: 'Achievements', href: '/dashboard/student/achievements' },
    { icon: BarChart2, label: 'Analytics', href: '/dashboard/student/analytics' },
    { icon: Settings, label: 'Settings', href: '/dashboard/student/settings' },
  ],
  instructor: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/instructor' },
    { icon: BookOpen, label: 'My Courses', href: '/dashboard/instructor/courses' },
    { icon: PlusCircle, label: 'Create Course', href: '/dashboard/instructor/create' },
    { icon: Users, label: 'Students', href: '/dashboard/instructor/students' },
    { icon: Video, label: 'Live Sessions', href: '/dashboard/instructor/live' },
    { icon: BarChart2, label: 'Analytics', href: '/dashboard/instructor/analytics' },
    { icon: CreditCard, label: 'Revenue', href: '/dashboard/instructor/revenue' },
    { icon: MessageSquare, label: 'Messages', href: '/dashboard/instructor/messages', badge: 3 },
    { icon: Settings, label: 'Settings', href: '/dashboard/instructor/settings' },
  ],
  institution: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/institution' },
    { icon: Users, label: 'Learners', href: '/dashboard/institution/learners' },
    { icon: Star, label: 'Instructors', href: '/dashboard/institution/instructors' },
    { icon: BookOpen, label: 'Courses', href: '/dashboard/institution/courses' },
    { icon: Target, label: 'Learning Paths', href: '/dashboard/institution/paths' },
    { icon: BarChart2, label: 'Analytics', href: '/dashboard/institution/analytics' },
    { icon: Building2, label: 'Organization', href: '/dashboard/institution/org' },
    { icon: CreditCard, label: 'Billing', href: '/dashboard/institution/billing' },
    { icon: Settings, label: 'Settings', href: '/dashboard/institution/settings' },
  ],
  admin: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/admin' },
    { icon: Users, label: 'Users', href: '/dashboard/admin/users' },
    { icon: Star, label: 'Instructors', href: '/dashboard/admin/instructors' },
    { icon: BookOpen, label: 'Course Library', href: '/dashboard/admin/courses' },
    { icon: Shield, label: 'Moderation', href: '/dashboard/admin/moderation' },
    { icon: CreditCard, label: 'Subscriptions', href: '/dashboard/admin/subscriptions' },
    { icon: TrendingUp, label: 'Platform Analytics', href: '/dashboard/admin/analytics' },
    { icon: MessageSquare, label: 'Support', href: '/dashboard/admin/support', badge: 12 },
    { icon: Settings, label: 'Platform Settings', href: '/dashboard/admin/settings' },
  ],
};

const ROLE_COLORS: Record<UserRole, string> = {
  student: 'from-primary-500 to-secondary-500',
  instructor: 'from-accent-500 to-red-500',
  institution: 'from-secondary-500 to-primary-500',
  admin: 'from-slate-600 to-slate-800',
};

const ROLE_LABELS: Record<UserRole, string> = {
  student: 'Student',
  instructor: 'Instructor',
  institution: 'Institution',
  admin: 'Admin',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!user) {
    navigate('/login');
    return null;
  }

  const sidebarItems = SIDEBAR_ITEMS[user.role];
  const roleColor = ROLE_COLORS[user.role];

  const notifications = [
    { id: 1, title: 'New assignment due', message: 'React Hooks project is due in 2 days', time: '2h ago', type: 'warning' },
    { id: 2, title: 'Badge earned!', message: 'You earned the "Week Warrior" badge', time: '5h ago', type: 'achievement' },
    { id: 3, title: 'Live class starting', message: 'Advanced JavaScript — starts in 30 min', time: '30m ago', type: 'info' },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 border-b border-lw-border">
        <Link to="/" className="flex items-center gap-2.5">
          <div className={`w-8 h-8 bg-gradient-to-br ${roleColor} rounded-lg flex items-center justify-center`}>
            <Zap className="w-4 h-4 text-white" />
          </div>
          {sidebarOpen && (
            <span className="font-display font-bold text-base text-lw-text">
              Learning<span className="text-primary-500">Wheel</span>
            </span>
          )}
        </Link>
      </div>

      {/* User Profile */}
      {sidebarOpen && (
        <div className={`m-3 p-3 rounded-xl bg-gradient-to-br ${roleColor} bg-opacity-10`}>
          <div className="flex items-center gap-3">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-xl object-cover ring-2 ring-white"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-lw-text truncate">{user.name}</p>
              <span className={`badge bg-gradient-to-r ${roleColor} text-white text-xs`}>
                {ROLE_LABELS[user.role]}
              </span>
            </div>
          </div>
          {user.role === 'student' && (
            <div className="mt-3">
              <div className="flex justify-between text-xs text-lw-text-secondary mb-1.5">
                <span>Level {user.level}</span>
                <span>{user.points?.toLocaleString()} XP</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '68%' }} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Nav Items */}
      <nav className="flex-1 px-2 py-3 overflow-y-auto space-y-1 scrollbar-thin">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`sidebar-link ${active ? 'sidebar-link-active' : 'sidebar-link-inactive'}`}
              onClick={() => setMobileSidebarOpen(false)}
            >
              <Icon className="w-4.5 h-4.5 flex-shrink-0" />
              {sidebarOpen && (
                <>
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className={`px-1.5 py-0.5 rounded-md text-xs font-bold ${active ? 'bg-white/20 text-white' : 'bg-primary-100 text-primary-600'}`}>
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-lw-border space-y-1">
        <button
          onClick={() => navigate('/')}
          className="sidebar-link sidebar-link-inactive w-full text-secondary-600"
        >
          <Globe className="w-4.5 h-4.5 flex-shrink-0" />
          {sidebarOpen && <span>Go to Website</span>}
        </button>
        <button
          onClick={logout}
          className="sidebar-link sidebar-link-inactive w-full text-red-500 hover:bg-red-50"
        >
          <LogOut className="w-4.5 h-4.5 flex-shrink-0" />
          {sidebarOpen && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-lw-surface overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex flex-col bg-white border-r border-lw-border transition-all duration-300 ${sidebarOpen ? 'w-60' : 'w-16'}`}>
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileSidebarOpen(false)} />
          <aside className="relative w-64 bg-white flex flex-col shadow-xl">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-lw-border px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 text-lw-text-secondary hover:text-primary-500 rounded-xl hover:bg-lw-surface transition-colors"
              onClick={() => setMobileSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            {/* Desktop sidebar toggle */}
            <button
              className="hidden lg:flex p-2 text-lw-text-secondary hover:text-primary-500 rounded-xl hover:bg-lw-surface transition-colors"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Search */}
            <div className="relative hidden sm:flex items-center">
              <Search className="absolute left-3 w-4 h-4 text-lw-text-muted" />
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!globalSearch.trim()) {
                    toast.error('Type something to search.');
                    return;
                  }
                  toast.success(`Searching for "${globalSearch.trim()}"`);
                }}
              >
                <input
                  type="text"
                  value={globalSearch}
                  onChange={(event) => setGlobalSearch(event.target.value)}
                  placeholder="Search courses, lessons..."
                  className="pl-9 pr-4 py-2 rounded-xl border border-lw-border bg-lw-surface text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </form>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Go to Website */}
            <button
              onClick={() => navigate('/')}
              className="hidden sm:flex items-center gap-2 px-3 py-2 bg-secondary-50 text-secondary-600 rounded-xl text-sm font-medium hover:bg-secondary-100 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="hidden md:inline">Go to Website</span>
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 text-lw-text-secondary hover:text-primary-500 hover:bg-lw-surface rounded-xl transition-colors"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent-500 rounded-full" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-lw-border z-50 animate-scale-in">
                  <div className="p-4 border-b border-lw-border flex items-center justify-between">
                    <h3 className="font-semibold text-lw-text">Notifications</h3>
                    <button
                      onClick={() => {
                        setNotifOpen(false);
                        toast.success('All notifications marked as read');
                      }}
                      className="text-xs text-primary-500 hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="divide-y divide-lw-border max-h-72 overflow-y-auto">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => {
                          setNotifOpen(false);
                          toast.info(n.message);
                        }}
                        className="w-full text-left p-4 hover:bg-lw-surface transition-colors cursor-pointer"
                      >
                        <p className="text-sm font-semibold text-lw-text">{n.title}</p>
                        <p className="text-xs text-lw-text-secondary mt-0.5">{n.message}</p>
                        <p className="text-xs text-lw-text-muted mt-1">{n.time}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-lw-surface transition-colors"
              >
                <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-lg object-cover" />
                <ChevronDown className="w-4 h-4 text-lw-text-muted hidden sm:block" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-xl border border-lw-border z-50 animate-scale-in">
                  <div className="p-3 border-b border-lw-border">
                    <p className="text-sm font-semibold text-lw-text">{user.name}</p>
                    <p className="text-xs text-lw-text-muted capitalize">{user.role}</p>
                  </div>
                  <div className="p-1">
                    <button
                      onClick={() => { navigate('/profile'); setProfileOpen(false); }}
                      className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-lw-text-secondary hover:bg-lw-surface hover:text-primary-500 transition-colors"
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </button>
                    <button
                      onClick={() => { navigate('/'); setProfileOpen(false); }}
                      className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-secondary-600 hover:bg-secondary-50 transition-colors"
                    >
                      <Globe className="w-4 h-4" />
                      Go to Website
                    </button>
                    <button
                      onClick={() => { navigate('/'); setProfileOpen(false); }}
                      className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-lw-text-secondary hover:bg-lw-surface transition-colors"
                    >
                      <Home className="w-4 h-4" />
                      Public Homepage
                    </button>
                    <button
                      onClick={() => { navigate('/help'); setProfileOpen(false); }}
                      className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-lw-text-secondary hover:bg-lw-surface transition-colors"
                    >
                      <HelpCircle className="w-4 h-4" />
                      Help & Support
                    </button>
                    <div className="border-t border-lw-border mt-1 pt-1">
                      <button
                        onClick={() => { logout(); setProfileOpen(false); }}
                        className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          {children}
        </main>
      </div>
    </div>
  );
}
