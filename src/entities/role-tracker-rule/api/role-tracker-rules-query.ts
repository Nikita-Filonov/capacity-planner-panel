import { useQuery } from '@tanstack/react-query';
import {
  getRoleTrackerRule,
  getRoleTrackerRules,
} from './role-tracker-rules-api';
import { roleTrackerRulesKeys } from './role-tracker-rules-keys';
import type {
  GetRoleTrackerRulesQuery,
  RoleTrackerRuleId,
} from '@/entities/role-tracker-rule/types';
import type { QueryOptions } from '@/shared/api/http';

type GetRoleTrackerRuleData = Awaited<ReturnType<typeof getRoleTrackerRule>>;
type GetRoleTrackerRulesData = Awaited<ReturnType<typeof getRoleTrackerRules>>;

export const useGetRoleTrackerRuleQuery = (
  id: RoleTrackerRuleId,
  options?: QueryOptions<GetRoleTrackerRuleData>,
) =>
  useQuery({
    ...options,
    queryKey: roleTrackerRulesKeys.detail(id),
    queryFn: () => getRoleTrackerRule(id),
  });

export const useGetRoleTrackerRulesQuery = (
  query: GetRoleTrackerRulesQuery,
  options?: QueryOptions<GetRoleTrackerRulesData>,
) =>
  useQuery({
    ...options,
    queryKey: roleTrackerRulesKeys.list(query),
    queryFn: () => getRoleTrackerRules(query),
  });
