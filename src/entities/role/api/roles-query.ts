import { useQuery } from '@tanstack/react-query';
import { getRoles } from './roles-api';
import { rolesKeys } from './roles-keys';
import type { QueryOptions } from '@/shared/api/http';

type GetRolesData = Awaited<ReturnType<typeof getRoles>>;

export const useGetRolesQuery = (options?: QueryOptions<GetRolesData>) => {
  return useQuery({
    ...options,
    queryKey: rolesKeys.list(),
    queryFn: getRoles,
  });
};
