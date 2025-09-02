import { useQuery } from '@tanstack/react-query';
import { getUsers } from './users-api';
import { usersKeys } from './users-keys';
import type { QueryOptions } from '@/shared/api/http';

type GetUsersData = Awaited<ReturnType<typeof getUsers>>;

export const useGetUsersQuery = (options?: QueryOptions<GetUsersData>) => {
  return useQuery({
    ...options,
    queryKey: usersKeys.list(),
    queryFn: getUsers,
  });
};
