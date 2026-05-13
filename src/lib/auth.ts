import type { User, UserRole } from '@/types';
import { MOCK_USER } from '@/constants/mockData';

const AUTH_KEY = 'lw_auth_user';

export const DEMO_USERS: Record<UserRole, User> = {
  student: {
    ...MOCK_USER,
    role: 'student',
    name: 'Alex Morgan',
    email: 'student@demo.com',
  },
  instructor: {
    id: 'i1',
    name: 'Dr. Sarah Johnson',
    email: 'instructor@demo.com',
    role: 'instructor',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    points: 8920,
    level: 28,
    streak: 45,
    badges: MOCK_USER.badges,
  },
  institution: {
    id: 'org1',
    name: 'TechCorp University',
    email: 'admin@techcorp.edu',
    role: 'institution',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
    points: 0,
    level: 1,
    streak: 0,
    badges: [],
  },
  admin: {
    id: 'admin1',
    name: 'Platform Admin',
    email: 'admin@learningwheel.io',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face',
    points: 0,
    level: 99,
    streak: 0,
    badges: [],
  },
};

export function getAuthUser(): User | null {
  try {
    const stored = localStorage.getItem(AUTH_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function loginUser(role: UserRole): User {
  const user = DEMO_USERS[role];
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  return user;
}

export function logoutUser(): void {
  localStorage.removeItem(AUTH_KEY);
}

export function isLoggedIn(): boolean {
  return getAuthUser() !== null;
}

export function getDashboardRoute(role: UserRole): string {
  const routes: Record<UserRole, string> = {
    student: '/dashboard/student',
    instructor: '/dashboard/instructor',
    institution: '/dashboard/institution',
    admin: '/dashboard/admin',
  };
  return routes[role];
}
