import { fetchJson } from './http';
import type { DashboardStats } from './types';

export function getDashboardStats(): Promise<DashboardStats> {
  return fetchJson<DashboardStats>('/api/dashboard/stats');
}
