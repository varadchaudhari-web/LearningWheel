import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Menu, X, ChevronDown, BookOpen, Zap, LayoutDashboard, LogOut, User, Bell } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, logout, goToDashboard } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Courses', href: '/courses' },
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    {
      label: 'Resources',
      href: '#',
      children: [
        { label: 'Blog', href: '/blog' },
        { label: 'About Us', href: '/about' },
        { label: 'Testimonials', href: '/testimonials' },
        { label: 'FAQ', href: '/faq' },
      ],
    },
    { label: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-lw-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center shadow-primary">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-lw-text">
              Learning<span className="text-primary-500">Wheel</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="relative group">
                  <button className="nav-link flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-lw-surface">
                    {link.label}
                    <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-lw-border py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.href}
                        className="block px-4 py-2.5 text-sm text-lw-text-secondary hover:text-primary-500 hover:bg-lw-surface transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`nav-link px-3 py-2 rounded-lg hover:bg-lw-surface ${isActive(link.href) ? 'text-primary-500 bg-primary-50' : ''}`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                {/* Back to Dashboard */}
                <button
                  onClick={goToDashboard}
                  className="flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-600 rounded-xl text-sm font-semibold hover:bg-primary-100 transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Back to Dashboard
                </button>

                {/* Notification Bell */}
                <button className="relative p-2 text-lw-text-secondary hover:text-primary-500 hover:bg-lw-surface rounded-xl transition-colors">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-500 rounded-full" />
                </button>

                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-lw-surface transition-colors"
                  >
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-lg object-cover" />
                    <div className="text-left hidden xl:block">
                      <p className="text-sm font-semibold text-lw-text leading-tight">{user.name}</p>
                      <p className="text-xs text-lw-text-muted capitalize">{user.role}</p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-lw-text-muted" />
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-lw-border py-1 z-50 animate-scale-in">
                      <div className="px-4 py-3 border-b border-lw-border">
                        <p className="text-sm font-semibold text-lw-text">{user.name}</p>
                        <p className="text-xs text-lw-text-muted">{user.email}</p>
                      </div>
                      <button
                        onClick={() => { goToDashboard(); setIsUserMenuOpen(false); }}
                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-lw-text-secondary hover:text-primary-500 hover:bg-lw-surface transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        Go to Dashboard
                      </button>
                      <Link
                        to="/courses"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-lw-text-secondary hover:text-primary-500 hover:bg-lw-surface transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <BookOpen className="w-4 h-4" />
                        Browse Courses
                      </Link>
                      <Link
                        to="/profile"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-lw-text-secondary hover:text-primary-500 hover:bg-lw-surface transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <User className="w-4 h-4" />
                        Profile
                      </Link>
                      <div className="border-t border-lw-border mt-1 pt-1">
                        <button
                          onClick={() => { logout(); setIsUserMenuOpen(false); }}
                          className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link px-4 py-2">Sign In</Link>
                <Link to="/signup" className="btn-primary py-2.5 px-5 text-sm">
                  Get Started Free
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-lw-text rounded-xl hover:bg-lw-surface transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-lw-border animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <p className="text-xs font-semibold text-lw-text-muted uppercase tracking-wider px-3 pt-3 pb-1">{link.label}</p>
                  {link.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.href}
                      className="block px-3 py-2.5 text-sm text-lw-text-secondary rounded-xl hover:bg-lw-surface hover:text-primary-500 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`block px-3 py-2.5 text-sm font-medium rounded-xl hover:bg-lw-surface transition-colors ${isActive(link.href) ? 'text-primary-500 bg-primary-50' : 'text-lw-text-secondary'}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="pt-3 border-t border-lw-border space-y-2">
              {user ? (
                <>
                  <button
                    onClick={() => { goToDashboard(); setIsOpen(false); }}
                    className="flex items-center gap-2 w-full px-4 py-3 bg-primary-50 text-primary-600 rounded-xl text-sm font-semibold hover:bg-primary-100 transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Back to Dashboard
                  </button>
                  <button
                    onClick={() => { logout(); setIsOpen(false); }}
                    className="flex items-center gap-2 w-full px-4 py-3 bg-red-50 text-red-500 rounded-xl text-sm font-semibold hover:bg-red-100 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="block btn-outline text-center" onClick={() => setIsOpen(false)}>Sign In</Link>
                  <Link to="/signup" className="block btn-primary text-center" onClick={() => setIsOpen(false)}>Get Started Free</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
