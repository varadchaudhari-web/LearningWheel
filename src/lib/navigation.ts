import type { UserRole } from '@/types';

export function getDashboardRouteForRole(role?: UserRole): string {
  if (role === 'instructor') return '/dashboard/instructor';
  if (role === 'institution') return '/dashboard/institution';
  if (role === 'admin') return '/dashboard/admin';
  return '/dashboard/student';
}

export function getLoggedInCtaLabel(role?: UserRole): string {
  if (role === 'instructor') return 'Open Instructor Workspace';
  if (role === 'institution') return 'Open Organization Workspace';
  if (role === 'admin') return 'Open Admin Console';
  return 'Continue Learning';
}
