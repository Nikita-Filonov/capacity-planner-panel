import { httpClient } from '@/shared/api/http';
import type {
  CreateUserRequest,
  GetUserResponse,
  GetUsersResponse,
  UpdateUserRequest,
  UserId,
} from '@/entities/user/types';

export const getUser = async (id: UserId): Promise<GetUserResponse> => {
  return await httpClient().get(`users/${id}`).json<GetUserResponse>();
};

export const getUsers = async (): Promise<GetUsersResponse> => {
  return await httpClient().get('users').json<GetUsersResponse>();
};

export const createUser = async (
  request: CreateUserRequest,
): Promise<GetUserResponse> => {
  return await httpClient()
    .post('users', { json: request })
    .json<GetUserResponse>();
};

export const updateUser = async (
  id: UserId,
  request: UpdateUserRequest,
): Promise<GetUserResponse> => {
  return await httpClient()
    .patch(`users/${id}`, { json: request })
    .json<GetUserResponse>();
};

export const deleteUser = async (id: UserId): Promise<void> => {
  await httpClient().delete(`users/${id}`);
};
