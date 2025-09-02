import type { Project } from '@/entities/project/types';

export const getProjectTitle = (project: Project): string => {
  return `#${project.id} · ${project.name}`;
};
