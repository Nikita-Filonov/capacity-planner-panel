import { useCallback } from 'react';
import { useIsFetching, useQueryClient } from '@tanstack/react-query';
import { sprintsKeys } from '@/entities/sprint/api';
import { sprintTasksKeys } from '@/entities/sprint-task/api';

export const useSprintDetailsRefresh = (sprintId: number) => {
  const queryClient = useQueryClient();

  const loading = !!(
    useIsFetching({ queryKey: sprintsKeys.detail(sprintId) }) +
    useIsFetching({ queryKey: sprintsKeys.capacity(sprintId) }) +
    useIsFetching({ queryKey: sprintTasksKeys.listBySprint(sprintId) })
  );

  const onRefresh = useCallback(() => {
    return Promise.all([
      queryClient.refetchQueries({
        queryKey: sprintsKeys.detail(sprintId),
        type: 'active',
      }),
      queryClient.refetchQueries({
        queryKey: sprintsKeys.capacity(sprintId),
        type: 'active',
      }),
      queryClient.refetchQueries({
        queryKey: sprintTasksKeys.listBySprint(sprintId),
        type: 'active',
      }),
    ]);
  }, [sprintId, queryClient]);

  return { loading, onRefresh };
};
