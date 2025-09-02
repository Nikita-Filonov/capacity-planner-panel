import type { ProjectId } from '@/entities/project/types';

export const projectSettingsKeys = {
  all: ['project-settings'] as const,
  detail: (projectId: ProjectId) =>
    [...projectSettingsKeys.all, projectId] as const,

  update: () => [...projectSettingsKeys.all, 'update'] as const,
};
