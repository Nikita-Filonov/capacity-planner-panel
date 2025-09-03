import { useQuery } from '@tanstack/react-query';
import { getUser, getUsers } from './users-api';
import { usersKeys } from './users-keys';
import type { QueryOptions } from '@/shared/api/http';
import type { UserId } from '@/entities/user/types';

type GetUserData = Awaited<ReturnType<typeof getUser>>;
type GetUsersData = Awaited<ReturnType<typeof getUsers>>;

export const useGetUserQuery = (
  id: UserId,
  options?: QueryOptions<GetUserData>,
) => {
  return useQuery({
    ...options,
    queryKey: usersKeys.detail(id),
    queryFn: () => getUser(id),
  });
};

export const useGetUsersQuery = (options?: QueryOptions<GetUsersData>) => {
  return useQuery({
    ...options,
    queryKey: usersKeys.list(),
    queryFn: getUsers,
  });
};
