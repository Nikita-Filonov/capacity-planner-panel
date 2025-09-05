import { useQuery } from '@tanstack/react-query';
import { getRole, getRoles } from './roles-api';
import { rolesKeys } from './roles-keys';
import type { QueryOptions } from '@/shared/api/http';
import type { RoleId } from '@/entities/role/types';

type GetRoleData = Awaited<ReturnType<typeof getRole>>;
type GetRolesData = Awaited<ReturnType<typeof getRoles>>;

export const useGetRoleQuery = (
  id: RoleId,
  options?: QueryOptions<GetRoleData>,
) => {
  return useQuery({
    ...options,
    queryKey: rolesKeys.detail(id),
    queryFn: () => getRole(id),
  });
};

export const useGetRolesQuery = (options?: QueryOptions<GetRolesData>) => {
  return useQuery({
    ...options,
    queryKey: rolesKeys.list(),
    queryFn: getRoles,
  });
};
