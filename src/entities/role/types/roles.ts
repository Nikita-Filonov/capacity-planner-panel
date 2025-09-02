export type RoleId = number;

export interface Role {
  id: RoleId;
  name: string;
  hoursPerDay: number;
  adjustmentHoursPerSprint: number;
}

export interface CreateRoleRequest {
  name: string;
  hoursPerDay: number;
  adjustmentHoursPerSprint: number;
}

export type UpdateRoleRequest = CreateRoleRequest;

export interface GetRoleResponse {
  role: Role;
}

export interface GetRolesResponse {
  roles: Role[];
}
