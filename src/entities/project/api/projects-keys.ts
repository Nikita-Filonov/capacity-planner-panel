import type { ProjectId } from '@/entities/project/types';

export const projectsKeys = {
  all: ['projects'] as const,
  list: () => [...projectsKeys.all, 'list'] as const,
  listModal: () => [...projectsKeys.list(), 'modal'] as const,
  detail: (id: ProjectId) => [...projectsKeys.all, id] as const,

  create: () => [...projectsKeys.all, 'create'] as const,
  update: () => [...projectsKeys.all, 'update'] as const,
  delete: () => [...projectsKeys.all, 'delete'] as const,
};
