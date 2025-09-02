import type { Sprint } from '@/entities/sprint/types';

export const getSprintTitle = (sprint: Sprint): string => {
  return `#${sprint.id} · ${sprint.name}`;
};

export const getSprintFullTitle = (sprint: Sprint): string => {
  return `${getSprintTitle(sprint)} · ${sprint.startDate} – ${sprint.endDate}`;
};
