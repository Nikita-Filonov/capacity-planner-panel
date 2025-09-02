import type { GetSprintsQuery, SprintId } from '@/entities/sprint/types';

export const sprintsKeys = {
  all: ['sprints'] as const,

  list: (query?: GetSprintsQuery) =>
    query
      ? ([...sprintsKeys.all, 'list', query.projectId] as const)
      : ([...sprintsKeys.all, 'list'] as const),
  listModal: (query: GetSprintsQuery) =>
    [...sprintsKeys.list(query), 'modal'] as const,

  detail: (id: SprintId) => [...sprintsKeys.all, id] as const,

  create: () => [...sprintsKeys.all, 'create'] as const,
  update: () => [...sprintsKeys.all, 'update'] as const,
  delete: () => [...sprintsKeys.all, 'delete'] as const,

  setUsers: () => [...sprintsKeys.all, 'set-users'] as const,
  capacity: (id: SprintId) => [...sprintsKeys.all, id, 'capacity'] as const,
  publishCapacityReport: () =>
    [...sprintsKeys.all, 'publish-capacity-report'] as const,
};
