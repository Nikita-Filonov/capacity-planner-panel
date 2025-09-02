import type { Role } from '@/entities/role/types';

export const getRoleTitle = (role: Role): string => {
  return `#${role.id} · ${role.name}`;
};
