import type { UserId } from '@/entities/user/types';

export const usersKeys = {
  all: ['users'] as const,
  list: () => [...usersKeys.all] as const,
  detail: (id: UserId) => [...usersKeys.all, id] as const,
  create: () => [...usersKeys.all, 'create'] as const,
  update: () => [...usersKeys.all, 'update'] as const,
  delete: () => [...usersKeys.all, 'delete'] as const,
};
