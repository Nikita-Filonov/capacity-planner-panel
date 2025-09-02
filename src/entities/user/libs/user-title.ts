import type { SimpleUser } from '@/entities/user/types';

export const getUserTitle = (user: SimpleUser): string => {
  return `${user.id} · ${user.username}`;
};

export const getUserFullTitle = (user: SimpleUser): string => {
  return `${user.id} · ${user.username} · ${user.role.name}`;
};
