import { useQuery } from '@tanstack/react-query';
import { getUserVacation, getUserVacations } from './user-vacations-api';
import { userVacationsKeys } from './user-vacations-keys';
import type {
  GetUserVacationsQuery,
  UserVacationId,
} from '@/entities/user-vacation/types';
import type { QueryOptions } from '@/shared/api/http';

type GetUserVacationData = Awaited<ReturnType<typeof getUserVacation>>;
type GetUserVacationsData = Awaited<ReturnType<typeof getUserVacations>>;

export const useGetUserVacationQuery = (
  id: UserVacationId,
  options?: QueryOptions<GetUserVacationData>,
) =>
  useQuery({
    ...options,
    queryKey: userVacationsKeys.detail(id),
    queryFn: () => getUserVacation(id),
  });

export const useGetUserVacationsQuery = (
  query: GetUserVacationsQuery,
  options?: QueryOptions<GetUserVacationsData>,
) =>
  useQuery({
    ...options,
    queryKey: userVacationsKeys.list(query),
    queryFn: () => getUserVacations(query),
  });
