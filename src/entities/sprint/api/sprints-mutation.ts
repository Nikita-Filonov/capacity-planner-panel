import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createSprint,
  deleteSprint,
  publishSprintCapacityReport,
  setSprintUsers,
  updateSprint,
} from './sprints-api';
import { sprintsKeys } from './sprints-keys';
import type {
  CreateSprintRequest,
  SetSprintUsersRequest,
  SprintId,
  UpdateSprintRequest,
} from '@/entities/sprint/types';
import type { MutationOptions, WithId, WithRequest } from '@/shared/api/http';

type CreateSprintData = Awaited<ReturnType<typeof createSprint>>;
type UpdateSprintData = Awaited<ReturnType<typeof updateSprint>>;
type DeleteSprintData = Awaited<ReturnType<typeof deleteSprint>>;
type SetSprintUsersData = Awaited<ReturnType<typeof setSprintUsers>>;
type PublishSprintCapacityReportData = Awaited<
  ReturnType<typeof publishSprintCapacityReport>
>;

export const useCreateSprintMutation = (
  options?: MutationOptions<CreateSprintData, WithRequest<CreateSprintRequest>>,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintsKeys.create(),
    mutationFn: ({ request }) => createSprint(request),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintsKeys.list() });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};

export const useUpdateSprintMutation = (
  options?: MutationOptions<
    UpdateSprintData,
    WithId<SprintId> & WithRequest<UpdateSprintRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintsKeys.update(),
    mutationFn: ({ id, request }) => updateSprint(id, request),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintsKeys.list() });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};

export const useDeleteSprintMutation = (
  options?: MutationOptions<DeleteSprintData, WithId<SprintId>>,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintsKeys.delete(),
    mutationFn: ({ id }) => deleteSprint(id),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintsKeys.list() });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};

export const useSetSprintUsersMutation = (
  options?: MutationOptions<
    SetSprintUsersData,
    WithId<SprintId> & WithRequest<SetSprintUsersRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintsKeys.setUsers(),
    mutationFn: ({ id, request }) => setSprintUsers(id, request),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintsKeys.list() });
      await qc.invalidateQueries({
        queryKey: sprintsKeys.detail(variables.id),
      });
      await qc.invalidateQueries({
        queryKey: sprintsKeys.capacity(variables.id),
      });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};

export const usePublishSprintCapacityReportMutation = (
  options?: MutationOptions<PublishSprintCapacityReportData, WithId<SprintId>>,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintsKeys.publishCapacityReport(),
    mutationFn: ({ id }) => publishSprintCapacityReport(id),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({
        queryKey: sprintsKeys.capacity(variables.id),
      });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};
