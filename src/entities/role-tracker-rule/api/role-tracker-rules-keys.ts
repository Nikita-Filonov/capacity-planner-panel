import type {
  GetRoleTrackerRulesQuery,
  RoleTrackerRuleId,
} from '@/entities/role-tracker-rule/types';

export const roleTrackerRulesKeys = {
  all: ['role-tracker-rules'] as const,

  list: (query?: GetRoleTrackerRulesQuery) =>
    query
      ? ([...roleTrackerRulesKeys.all, 'list', query.roleId] as const)
      : ([...roleTrackerRulesKeys.all, 'list'] as const),
  detail: (id: RoleTrackerRuleId) =>
    [...roleTrackerRulesKeys.all, 'detail', id] as const,

  create: () => [...roleTrackerRulesKeys.all, 'create'] as const,
  update: () => [...roleTrackerRulesKeys.all, 'update'] as const,
  delete: () => [...roleTrackerRulesKeys.all, 'delete'] as const,
};
