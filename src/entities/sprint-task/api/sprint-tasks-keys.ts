import type {
  GetSprintTasksQuery,
  SprintTaskId,
} from '@/entities/sprint-task/types';

export const sprintTasksKeys = {
  all: ['sprint-tasks'] as const,

  list: (query?: GetSprintTasksQuery) =>
    query
      ? ([
          ...sprintTasksKeys.all,
          'list',
          query.sprintId,
          query.userId ?? 'all',
        ] as const)
      : ([...sprintTasksKeys.all, 'list'] as const),
  listModal: (q: GetSprintTasksQuery) =>
    [...sprintTasksKeys.list(q), 'modal'] as const,
  listBySprint: (sprintId: number) =>
    [...sprintTasksKeys.all, 'list', sprintId] as const,

  detail: (id: SprintTaskId) => [...sprintTasksKeys.all, id] as const,

  create: () => [...sprintTasksKeys.all, 'create'] as const,
  update: () => [...sprintTasksKeys.all, 'update'] as const,
  delete: () => [...sprintTasksKeys.all, 'delete'] as const,

  clone: () => [...sprintTasksKeys.all, 'clone'] as const,
  pushToTracker: () => [...sprintTasksKeys.all, 'push-to-tracker'] as const,
  pullFromTracker: () => [...sprintTasksKeys.all, 'pull-from-tracker'] as const,
  importFromTrackerForUser: () =>
    [...sprintTasksKeys.all, 'import-from-tracker-for-user'] as const,
  importFromTrackerForUsers: () =>
    [...sprintTasksKeys.all, 'import-from-tracker-for-users'] as const,
  importFromTrackerForSprint: () =>
    [...sprintTasksKeys.all, 'import-from-tracker-for-sprint'] as const,
};
