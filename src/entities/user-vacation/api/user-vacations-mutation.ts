import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createUserVacation,
  deleteUserVacation,
  updateUserVacation,
} from './user-vacations-api';
import { userVacationsKeys } from './user-vacations-keys';
import type {
  CreateUserVacationRequest,
  UpdateUserVacationRequest,
  UserVacationId,
} from '@/entities/user-vacation/types';
import type { MutationOptions, WithId, WithRequest } from '@/shared/api/http';

type CreateUserVacationData = Awaited<ReturnType<typeof createUserVacation>>;
type UpdateUserVacationData = Awaited<ReturnType<typeof updateUserVacation>>;
type DeleteUserVacationData = Awaited<ReturnType<typeof deleteUserVacation>>;

export const useCreateUserVacationMutation = (
  options?: MutationOptions<
    CreateUserVacationData,
    WithRequest<CreateUserVacationRequest>
  >,
) => {
  const qc = useQueryClient();
  return useMutation({
    ...options,
    mutationKey: userVacationsKeys.create(),
    mutationFn: ({ request }) => createUserVacation(request),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: userVacationsKeys.list() });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};

export const useUpdateUserVacationMutation = (
  options?: MutationOptions<
    UpdateUserVacationData,
    WithId<UserVacationId> & WithRequest<UpdateUserVacationRequest>
  >,
) => {
  const qc = useQueryClient();
  return useMutation({
    ...options,
    mutationKey: userVacationsKeys.update(),
    mutationFn: ({ id, request }) => updateUserVacation(id, request),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: userVacationsKeys.list() });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};

export const useDeleteUserVacationMutation = (
  options?: MutationOptions<DeleteUserVacationData, WithId<UserVacationId>>,
) => {
  const qc = useQueryClient();
  return useMutation({
    ...options,
    mutationKey: userVacationsKeys.delete(),
    mutationFn: ({ id }) => deleteUserVacation(id),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: userVacationsKeys.list() });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};
