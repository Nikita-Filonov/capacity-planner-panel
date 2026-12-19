import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createRole, deleteRole, updateRole } from './roles-api';
import { rolesKeys } from './roles-keys';
import type {
  CreateRoleRequest,
  RoleId,
  UpdateRoleRequest,
} from '@/entities/role/types';
import type { MutationOptions, WithId, WithRequest } from '@/shared/api/http';

type CreateRoleData = Awaited<ReturnType<typeof createRole>>;
type UpdateRoleData = Awaited<ReturnType<typeof updateRole>>;
type DeleteRoleData = Awaited<ReturnType<typeof deleteRole>>;

export const useCreateRoleMutation = (
  options?: MutationOptions<CreateRoleData, WithRequest<CreateRoleRequest>>,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: rolesKeys.create(),
    mutationFn: ({ request }) => createRole(request),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: rolesKeys.list() });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};

export const useUpdateRoleMutation = (
  options?: MutationOptions<
    UpdateRoleData,
    WithId<RoleId> & WithRequest<UpdateRoleRequest>
  >,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: rolesKeys.update(),
    mutationFn: ({ id, request }) => updateRole(id, request),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: rolesKeys.list() });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};

export const useDeleteRoleMutation = (
  options?: MutationOptions<DeleteRoleData, WithId<RoleId>>,
) => {
  const qc = useQueryClient();

  return useMutation({
    ...options,
    mutationKey: rolesKeys.delete(),
    mutationFn: ({ id }) => deleteRole(id),
    onSuccess: async (data, variables, context, mutationContext) => {
      await qc.invalidateQueries({ queryKey: rolesKeys.list() });
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};
