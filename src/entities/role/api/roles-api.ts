import { httpClient } from '@/shared/api/http';
import type {
  CreateRoleRequest,
  GetRoleResponse,
  GetRolesResponse,
  RoleId,
  UpdateRoleRequest,
} from '@/entities/role/types';

export const getRole = async (id: RoleId): Promise<GetRoleResponse> => {
  return await httpClient().get(`roles/${id}`).json<GetRoleResponse>();
};

export const getRoles = async (): Promise<GetRolesResponse> => {
  return await httpClient().get('roles').json<GetRolesResponse>();
};

export const createRole = async (
  request: CreateRoleRequest,
): Promise<GetRoleResponse> => {
  return await httpClient()
    .post('roles', { json: request })
    .json<GetRoleResponse>();
};

export const updateRole = async (
  id: RoleId,
  request: UpdateRoleRequest,
): Promise<GetRoleResponse> => {
  return await httpClient()
    .patch(`roles/${id}`, { json: request })
    .json<GetRoleResponse>();
};

export const deleteRole = async (id: RoleId): Promise<void> => {
  await httpClient().delete(`roles/${id}`);
};
