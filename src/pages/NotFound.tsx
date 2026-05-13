import { Link } from 'react-router-dom';
import { Home, Search, Target } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen pt-16 bg-lw-surface flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="w-20 h-20 rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center mx-auto mb-6">
          <Target className="w-10 h-10" />
        </div>
        <h1 className="text-6xl font-display font-bold text-lw-text mb-3">404</h1>
        <h2 className="text-2xl font-bold text-lw-text mb-4">Page Not Found</h2>
        <p className="text-lw-text-secondary mb-8">
          Looks like this lesson doesn't exist yet. The page you're looking for may have been moved, deleted, or never existed.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="btn-primary flex items-center justify-center gap-2">
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link to="/courses" className="btn-outline flex items-center justify-center gap-2">
            <Search className="w-4 h-4" />
            Browse Courses
          </Link>
        </div>
      </div>
    </div>
  );
}
