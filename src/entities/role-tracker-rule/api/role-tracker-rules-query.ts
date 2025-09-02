import { useQuery } from '@tanstack/react-query';
import { getRoleTrackerRules } from './role-tracker-rules-api';
import { roleTrackerRulesKeys } from './role-tracker-rules-keys';
import type { GetRoleTrackerRulesQuery } from '@/entities/role-tracker-rule/types';
import type { QueryOptions } from '@/shared/api/http';

type GetRoleTrackerRulesData = Awaited<ReturnType<typeof getRoleTrackerRules>>;

export const useGetRoleTrackerRulesQuery = (
  query: GetRoleTrackerRulesQuery,
  options?: QueryOptions<GetRoleTrackerRulesData>,
) =>
  useQuery({
    ...options,
    queryKey: roleTrackerRulesKeys.list(query),
    queryFn: () => getRoleTrackerRules(query),
  });
