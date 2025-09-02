import { useQuery } from '@tanstack/react-query';
import { getSprint, getSprintCapacity, getSprints } from './sprints-api';
import { sprintsKeys } from './sprints-keys';
import type { GetSprintsQuery, SprintId } from '@/entities/sprint/types';
import type { QueryOptions } from '@/shared/api/http';

type GetSprintData = Awaited<ReturnType<typeof getSprint>>;
type GetSprintsData = Awaited<ReturnType<typeof getSprints>>;
type GetSprintCapacityData = Awaited<ReturnType<typeof getSprintCapacity>>;

export const useGetSprintQuery = (
  sprintId: SprintId,
  options?: QueryOptions<GetSprintData>,
) => {
  return useQuery({
    ...options,
    queryKey: sprintsKeys.detail(sprintId),
    queryFn: () => getSprint(sprintId),
  });
};

export const useGetSprintsQuery = (
  query: GetSprintsQuery,
  options?: QueryOptions<GetSprintsData>,
) => {
  return useQuery({
    ...options,
    queryKey: sprintsKeys.list(query),
    queryFn: () => getSprints(query),
  });
};

export const useGetSprintsModalQuery = (
  query?: GetSprintsQuery,
  options?: QueryOptions<GetSprintsData>,
) => {
  return useQuery({
    ...options,
    enabled: options?.enabled ?? !!query,
    queryKey: query ? sprintsKeys.listModal(query) : [],
    queryFn: () => getSprints(query as GetSprintsQuery),
  });
};

export const useGetSprintCapacityQuery = (
  sprintId: SprintId,
  options?: QueryOptions<GetSprintCapacityData>,
) => {
  return useQuery({
    ...options,
    queryKey: sprintsKeys.capacity(sprintId),
    queryFn: () => getSprintCapacity(sprintId),
  });
};
