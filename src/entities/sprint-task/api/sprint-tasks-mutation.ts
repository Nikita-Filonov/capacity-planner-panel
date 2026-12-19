import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  cloneSprintTasks,
  createSprintTask,
  deleteSprintTask,
  importSprintTaskFromTrackerForUser,
  importSprintTasksFromTrackerForSprint,
  importSprintTasksFromTrackerForUsers,
  pullSprintTasksFromTracker,
  pushSprintTasksToTracker,
  updateSprintTask,
} from './sprint-tasks-api';
import { sprintTasksKeys } from './sprint-tasks-keys';
import type {
  CloneSprintTasksRequest,
  CreateSprintTaskRequest,
  ImportSprintTaskFromTrackerForUserRequest,
  ImportSprintTasksFromTrackerForSprintRequest,
  ImportSprintTasksFromTrackerForUsersRequest,
  PullSprintTasksFromTrackerRequest,
  PushSprintTasksToTrackerRequest,
  SprintTaskId,
  UpdateSprintTaskRequest,
} from '@/entities/sprint-task/types';
import type { MutationOptions, WithId, WithRequest } from '@/shared/api/http';
import { sprintsKeys } from '@/entities/sprint/api';

type CreateSprintTaskData = Awaited<ReturnType<typeof createSprintTask>>;
type UpdateSprintTaskData = Awaited<ReturnType<typeof updateSprintTask>>;
type DeleteSprintTaskData = Awaited<ReturnType<typeof deleteSprintTask>>;
type CloneSprintTasksData = Awaited<ReturnType<typeof cloneSprintTasks>>;
type PushSprintTasksToTrackerData = Awaited<
  ReturnType<typeof pushSprintTasksToTracker>
>;
type PullSprintTasksFromTrackerData = Awaited<
  ReturnType<typeof pullSprintTasksFromTracker>
>;
type ImportSprintTaskFromTrackerForUserData = Awaited<
  ReturnType<typeof importSprintTaskFromTrackerForUser>
>;
type ImportSprintTasksFromTrackerForUsersData = Awaited<
  ReturnType<typeof importSprintTasksFromTrackerForUsers>
>;
type ImportSprintTasksFromTrackerForSprintData = Awaited<
  ReturnType<typeof importSprintTasksFromTrackerForSprint>
>;

export const useCreateSprintTaskMutation = (
  options?: MutationOptions<
    CreateSprintTaskData,
    WithRequest<CreateSprintTaskRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintTasksKeys.create(),
    mutationFn: ({ request }) => createSprintTask(request),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintTasksKeys.list() });
      await qc.invalidateQueries({
        queryKey: sprintsKeys.capacity(variables.request.sprintId),
      });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};

export const useUpdateSprintTaskMutation = (
  options?: MutationOptions<
    UpdateSprintTaskData,
    WithId<SprintTaskId> &
      WithRequest<UpdateSprintTaskRequest> & { sprintId: number }
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintTasksKeys.update(),
    mutationFn: ({ id, request }) => updateSprintTask(id, request),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintTasksKeys.list() });
      await qc.invalidateQueries({
        queryKey: sprintsKeys.capacity(variables.sprintId),
      });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};

export const useDeleteSprintTaskMutation = (
  options?: MutationOptions<
    DeleteSprintTaskData,
    WithId<SprintTaskId> & { sprintId: number }
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintTasksKeys.delete(),
    mutationFn: ({ id }) => deleteSprintTask(id),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintTasksKeys.list() });
      await qc.invalidateQueries({
        queryKey: sprintsKeys.capacity(variables.sprintId),
      });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};

export const useCloneSprintTasksMutation = (
  options?: MutationOptions<
    CloneSprintTasksData,
    WithRequest<CloneSprintTasksRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintTasksKeys.clone(),
    mutationFn: ({ request }) => cloneSprintTasks(request),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintTasksKeys.list() });
      await qc.invalidateQueries({
        queryKey: sprintsKeys.capacity(variables.request.destinationSprintId),
      });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};

export const usePushSprintTasksToTrackerMutation = (
  options?: MutationOptions<
    PushSprintTasksToTrackerData,
    WithRequest<PushSprintTasksToTrackerRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintTasksKeys.pushToTracker(),
    mutationFn: ({ request }) => pushSprintTasksToTracker(request),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintTasksKeys.list() });
      await qc.invalidateQueries({
        queryKey: sprintsKeys.capacity(variables.request.sprintId),
      });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};

export const usePullSprintTasksFromTrackerMutation = (
  options?: MutationOptions<
    PullSprintTasksFromTrackerData,
    WithRequest<PullSprintTasksFromTrackerRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintTasksKeys.pullFromTracker(),
    mutationFn: ({ request }) => pullSprintTasksFromTracker(request),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintTasksKeys.list() });
      await qc.invalidateQueries({
        queryKey: sprintsKeys.capacity(variables.request.sprintId),
      });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};

export const useImportSprintTaskFromTrackerForUserMutation = (
  options?: MutationOptions<
    ImportSprintTaskFromTrackerForUserData,
    WithRequest<ImportSprintTaskFromTrackerForUserRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintTasksKeys.importFromTrackerForUser(),
    mutationFn: ({ request }) => importSprintTaskFromTrackerForUser(request),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintTasksKeys.list() });
      await qc.invalidateQueries({
        queryKey: sprintsKeys.capacity(variables.request.sprintId),
      });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};

export const useImportSprintTasksFromTrackerForUsersMutation = (
  options?: MutationOptions<
    ImportSprintTasksFromTrackerForUsersData,
    WithRequest<ImportSprintTasksFromTrackerForUsersRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintTasksKeys.importFromTrackerForUsers(),
    mutationFn: ({ request }) => importSprintTasksFromTrackerForUsers(request),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintTasksKeys.list() });
      await qc.invalidateQueries({
        queryKey: sprintsKeys.capacity(variables.request.sprintId),
      });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};

export const useImportSprintTasksFromTrackerForSprintMutation = (
  options?: MutationOptions<
    ImportSprintTasksFromTrackerForSprintData,
    WithRequest<ImportSprintTasksFromTrackerForSprintRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: sprintTasksKeys.importFromTrackerForSprint(),
    mutationFn: ({ request }) => importSprintTasksFromTrackerForSprint(request),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: sprintTasksKeys.list() });
      await qc.invalidateQueries({
        queryKey: sprintsKeys.capacity(variables.request.sprintId),
      });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};
