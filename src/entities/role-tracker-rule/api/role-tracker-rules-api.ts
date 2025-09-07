import { getQueryString, httpClient } from '@/shared/api/http';
import type {
  CreateRoleTrackerRuleRequest,
  GetRoleTrackerRuleResponse,
  GetRoleTrackerRulesQuery,
  GetRoleTrackerRulesResponse,
  RoleTrackerRuleId,
  UpdateRoleTrackerRuleRequest,
} from '@/entities/role-tracker-rule/types';

export const getRoleTrackerRule = async (
  id: RoleTrackerRuleId,
): Promise<GetRoleTrackerRuleResponse> => {
  return httpClient()
    .get(`role-tracker-rules/${id}`)
    .json<GetRoleTrackerRuleResponse>();
};

export const getRoleTrackerRules = async (
  query: GetRoleTrackerRulesQuery,
): Promise<GetRoleTrackerRulesResponse> => {
  return httpClient()
    .get('role-tracker-rules', { searchParams: getQueryString(query) })
    .json<GetRoleTrackerRulesResponse>();
};

export const createRoleTrackerRule = async (
  request: CreateRoleTrackerRuleRequest,
): Promise<GetRoleTrackerRuleResponse> => {
  return httpClient()
    .post('role-tracker-rules', { json: request })
    .json<GetRoleTrackerRuleResponse>();
};

export const updateRoleTrackerRule = async (
  id: RoleTrackerRuleId,
  request: UpdateRoleTrackerRuleRequest,
): Promise<GetRoleTrackerRuleResponse> => {
  return httpClient()
    .patch(`role-tracker-rules/${id}`, { json: request })
    .json<GetRoleTrackerRuleResponse>();
};

export const deleteRoleTrackerRule = async (
  id: RoleTrackerRuleId,
): Promise<void> => {
  await httpClient().delete(`role-tracker-rules/${id}`);
};
