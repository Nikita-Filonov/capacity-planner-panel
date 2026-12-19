import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createRoleTrackerRule,
  deleteRoleTrackerRule,
  updateRoleTrackerRule,
} from './role-tracker-rules-api';
import { roleTrackerRulesKeys } from './role-tracker-rules-keys';
import type {
  CreateRoleTrackerRuleRequest,
  RoleTrackerRuleId,
  UpdateRoleTrackerRuleRequest,
} from '@/entities/role-tracker-rule/types';
import type { MutationOptions, WithId, WithRequest } from '@/shared/api/http';

type CreateRoleTrackerRuleData = Awaited<
  ReturnType<typeof createRoleTrackerRule>
>;
type UpdateRoleTrackerRuleData = Awaited<
  ReturnType<typeof updateRoleTrackerRule>
>;
type DeleteRoleTrackerRuleData = Awaited<
  ReturnType<typeof deleteRoleTrackerRule>
>;

export const useCreateRoleTrackerRuleMutation = (
  options?: MutationOptions<
    CreateRoleTrackerRuleData,
    WithRequest<CreateRoleTrackerRuleRequest>
  >,
) => {
  const qc = useQueryClient();
  return useMutation({
    ...options,
    mutationKey: roleTrackerRulesKeys.create(),
    mutationFn: ({ request }) => createRoleTrackerRule(request),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: roleTrackerRulesKeys.list() });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};

export const useUpdateRoleTrackerRuleMutation = (
  options?: MutationOptions<
    UpdateRoleTrackerRuleData,
    WithId<RoleTrackerRuleId> & WithRequest<UpdateRoleTrackerRuleRequest>
  >,
) => {
  const qc = useQueryClient();
  return useMutation({
    ...options,
    mutationKey: roleTrackerRulesKeys.update(),
    mutationFn: ({ id, request }) => updateRoleTrackerRule(id, request),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: roleTrackerRulesKeys.list() });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};

export const useDeleteRoleTrackerRuleMutation = (
  options?: MutationOptions<
    DeleteRoleTrackerRuleData,
    WithId<RoleTrackerRuleId>
  >,
) => {
  const qc = useQueryClient();
  return useMutation({
    ...options,
    mutationKey: roleTrackerRulesKeys.delete(),
    mutationFn: ({ id }) => deleteRoleTrackerRule(id),
    onSuccess: async (data, variables, ctx, mutationContext) => {
      await qc.invalidateQueries({ queryKey: roleTrackerRulesKeys.list() });
      options?.onSuccess?.(data, variables, ctx, mutationContext);
    },
  });
};
