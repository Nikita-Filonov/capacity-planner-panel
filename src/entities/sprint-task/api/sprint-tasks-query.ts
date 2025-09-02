import { useQuery } from '@tanstack/react-query';
import { getSprintTask, getSprintTasks } from './sprint-tasks-api';
import { sprintTasksKeys } from './sprint-tasks-keys';
import type {
  GetSprintTasksQuery,
  SprintTaskId,
} from '@/entities/sprint-task/types';
import type { QueryOptions } from '@/shared/api/http';

type GetSprintTaskData = Awaited<ReturnType<typeof getSprintTask>>;
type GetSprintTasksData = Awaited<ReturnType<typeof getSprintTasks>>;

export const useGetSprintTaskQuery = (
  id: SprintTaskId,
  options?: QueryOptions<GetSprintTaskData>,
) =>
  useQuery({
    ...options,
    queryKey: sprintTasksKeys.detail(id),
    queryFn: () => getSprintTask(id),
  });

export const useGetSprintTasksQuery = (
  query: GetSprintTasksQuery,
  options?: QueryOptions<GetSprintTasksData>,
) =>
  useQuery({
    ...options,
    queryKey: sprintTasksKeys.list(query),
    queryFn: () => getSprintTasks(query),
  });

export const useGetSprintTasksModalQuery = (
  query?: GetSprintTasksQuery,
  options?: QueryOptions<GetSprintTasksData>,
) =>
  useQuery({
    ...options,
    enabled: options?.enabled ?? query != null,
    queryKey: query ? sprintTasksKeys.listModal(query) : [],
    queryFn: () => getSprintTasks(query as GetSprintTasksQuery),
  });
