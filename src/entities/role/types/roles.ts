import type { RoleTrackerRule } from '@/entities/role-tracker-rule/types';

export type RoleId = number;

export interface SimpleRole {
  id: RoleId;
  name: string;
  hoursPerDay: number;
  adjustmentHoursPerSprint: number;
}

export interface FullRole extends SimpleRole {
  trackerRules: RoleTrackerRule[];
}

export interface CreateRoleRequest {
  name: string;
  hoursPerDay: number;
  adjustmentHoursPerSprint: number;
}

export type UpdateRoleRequest = CreateRoleRequest;

export interface GetRoleResponse {
  role: FullRole;
}

export interface GetRolesResponse {
  roles: FullRole[];
}
