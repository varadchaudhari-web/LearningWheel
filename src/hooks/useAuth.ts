import { useState, useEffect } from 'react';
import type { User, UserRole } from '@/types';
import { getAuthUser, loginUser, logoutUser, getDashboardRoute } from '@/lib/auth';
import { useNavigate } from 'react-router-dom';

export function useAuth() {
  const [user, setUser] = useState<User | null>(getAuthUser());
  const navigate = useNavigate();

  useEffect(() => {
    const stored = getAuthUser();
    setUser(stored);
  }, []);

  const login = (role: UserRole) => {
    const u = loginUser(role);
    setUser(u);
    navigate(getDashboardRoute(role));
  };

  const logout = () => {
    logoutUser();
    setUser(null);
    navigate('/');
  };

  const goToDashboard = () => {
    if (user) {
      navigate(getDashboardRoute(user.role));
    }
  };

  return { user, login, logout, goToDashboard, isLoggedIn: !!user };
}
