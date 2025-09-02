import { useQuery } from '@tanstack/react-query';
import { getUserVacations } from './user-vacations-api';
import { userVacationsKeys } from './user-vacations-keys';
import type { GetUserVacationsQuery } from '@/entities/user-vacation/types';
import type { QueryOptions } from '@/shared/api/http';

type GetUserVacationsData = Awaited<ReturnType<typeof getUserVacations>>;

export const useGetUserVacationsQuery = (
  query: GetUserVacationsQuery,
  options?: QueryOptions<GetUserVacationsData>,
) =>
  useQuery({
    ...options,
    queryKey: userVacationsKeys.list(query),
    queryFn: () => getUserVacations(query),
  });
