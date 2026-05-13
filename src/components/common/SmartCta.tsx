import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { getDashboardRouteForRole, getLoggedInCtaLabel } from '@/lib/navigation';

interface SmartCtaProps {
  loggedOutTo?: string;
  loggedOutLabel: string;
  className: string;
  showArrow?: boolean;
}

export default function SmartCta({ loggedOutTo = '/signup', loggedOutLabel, className, showArrow = true }: SmartCtaProps) {
  const { user } = useAuth();
  return (
    <Link to={user ? getDashboardRouteForRole(user.role) : loggedOutTo} className={className}>
      {user ? getLoggedInCtaLabel(user.role) : loggedOutLabel}
      {showArrow && <ArrowRight className="w-4 h-4" />}
    </Link>
  );
}
