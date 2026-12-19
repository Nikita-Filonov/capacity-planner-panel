import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createUser, deleteUser, updateUser } from './users-api';
import { usersKeys } from './users-keys';
import type {
  CreateUserRequest,
  UpdateUserRequest,
  UserId,
} from '@/entities/user/types';
import type { MutationOptions, WithId, WithRequest } from '@/shared/api/http';

type CreateUserData = Awaited<ReturnType<typeof createUser>>;
type UpdateUserData = Awaited<ReturnType<typeof updateUser>>;
type DeleteUserData = Awaited<ReturnType<typeof deleteUser>>;

export const useCreateUserMutation = (
  options?: MutationOptions<CreateUserData, WithRequest<CreateUserRequest>>,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: usersKeys.create(),
    mutationFn: ({ request }) => createUser(request),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: usersKeys.list() });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};

export const useUpdateUserMutation = (
  options?: MutationOptions<
    UpdateUserData,
    WithId<UserId> & WithRequest<UpdateUserRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: usersKeys.update(),
    mutationFn: ({ id, request }) => updateUser(id, request),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: usersKeys.list() });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};

export const useDeleteUserMutation = (
  options?: MutationOptions<DeleteUserData, WithId<UserId>>,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: usersKeys.delete(),
    mutationFn: ({ id }) => deleteUser(id),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: usersKeys.list() });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};
