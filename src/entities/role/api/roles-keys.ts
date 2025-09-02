import type { RoleId } from '@/entities/role/types';

export const rolesKeys = {
  all: ['roles'] as const,
  list: () => [...rolesKeys.all] as const,
  detail: (id: RoleId) => [...rolesKeys.all, id] as const,
  create: () => [...rolesKeys.all, 'create'] as const,
  update: () => [...rolesKeys.all, 'update'] as const,
  delete: () => [...rolesKeys.all, 'delete'] as const,
};
