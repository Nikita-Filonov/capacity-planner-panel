import type { SimpleRole } from '@/entities/role/types';

export const getRoleTitle = (role: SimpleRole): string => {
  return `#${role.id} · ${role.name}`;
};
