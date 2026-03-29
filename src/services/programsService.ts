import { fetchJson } from './http';
import type { ProgramWithCount } from './types';

export function getPrograms(): Promise<ProgramWithCount[]> {
  return fetchJson<ProgramWithCount[]>('/api/programs');
}
