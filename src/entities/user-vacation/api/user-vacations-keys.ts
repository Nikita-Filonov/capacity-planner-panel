import type {
  GetUserVacationsQuery,
  UserVacationId,
} from '@/entities/user-vacation/types';

export const userVacationsKeys = {
  all: ['user-vacations'] as const,

  list: (query?: GetUserVacationsQuery) =>
    query
      ? ([...userVacationsKeys.all, 'list', query.userId] as const)
      : ([...userVacationsKeys.all, 'list'] as const),
  detail: (id: UserVacationId) =>
    [...userVacationsKeys.all, 'detail', id] as const,

  create: () => [...userVacationsKeys.all, 'create'] as const,
  update: () => [...userVacationsKeys.all, 'update'] as const,
  delete: () => [...userVacationsKeys.all, 'delete'] as const,
};
