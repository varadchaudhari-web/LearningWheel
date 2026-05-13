import { Link } from 'react-router-dom';
import { Zap, Twitter, Linkedin, Github, Youtube, Mail, Phone, MapPin, Globe, LayoutDashboard, ArrowRight } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { getDashboardRouteForRole, getLoggedInCtaLabel } from '@/lib/navigation';

export default function Footer() {
  const year = new Date().getFullYear();
  const { user } = useAuth();

  const footerLinks = {
    'Platform': [
      { label: 'Browse Courses', href: '/courses' },
      { label: 'Features', href: '/features' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'For Instructors', href: '/for-instructors' },
      { label: 'For Institutions', href: '/for-institutions' },
    ],
    'Company': [
      { label: 'About Us', href: '/about' },
      { label: 'Blog & Resources', href: '/blog' },
      { label: 'Testimonials', href: '/testimonials' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact Us', href: '/contact' },
    ],
    'Support': [
      { label: 'Help Center', href: '/help' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Community Forum', href: '/community' },
      { label: 'Status Page', href: '/status' },
      { label: 'API Docs', href: '/api-docs' },
    ],
    'Legal': [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'Accessibility', href: '/accessibility' },
    ],
  };

  return (
    <footer className="bg-lw-text text-white">
      {/* Top CTA Banner */}
      <div className="bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">
              {user ? 'Ready to keep learning?' : 'Ready to accelerate your learning?'}
            </h3>
            <p className="text-white/80 text-sm">
              {user ? 'Jump back into your personalized LearningWheel workspace.' : 'Join 2M+ learners. Start free today with no credit card needed.'}
            </p>
          </div>
          <Link
            to={user ? getDashboardRouteForRole(user.role) : '/signup'}
            className="flex-shrink-0 px-8 py-3 bg-white text-primary-600 font-bold rounded-xl hover:bg-white/90 transition-colors shadow-lg"
          >
            {user ? (
              <span className="inline-flex items-center gap-2"><LayoutDashboard className="w-4 h-4" /> {getLoggedInCtaLabel(user.role)}</span>
            ) : (
              <span className="inline-flex items-center gap-2">Get Started Free <ArrowRight className="w-4 h-4" /></span>
            )}
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl">
                Learning<span className="text-secondary-400">Wheel</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              The AI-powered learning platform that personalizes education for every learner. 
              Gamified, interactive, and built for the modern world.
            </p>
            <div className="space-y-3 text-sm text-white/60">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-secondary-400 flex-shrink-0" />
                <span>hello@learningwheel.io</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-secondary-400 flex-shrink-0" />
                <span>+1 (888) 440-2024</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-secondary-400 flex-shrink-0" />
                <span>San Francisco, CA 94105</span>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { Icon: Twitter, href: '#', label: 'Twitter' },
                { Icon: Linkedin, href: '#', label: 'LinkedIn' },
                { Icon: Github, href: '#', label: 'GitHub' },
                { Icon: Youtube, href: '#', label: 'YouTube' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-primary-500 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white text-sm mb-4 uppercase tracking-wider">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-white/60 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {year} LearningWheel Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white/40 text-xs">All systems operational</span>
          </div>
          <div className="flex items-center gap-4">
            <Globe className="w-4 h-4 text-white/40" />
            <span className="text-white/40 text-sm">English (US)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
