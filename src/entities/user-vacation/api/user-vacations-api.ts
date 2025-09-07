import { getQueryString, httpClient } from '@/shared/api/http';
import type {
  CreateUserVacationRequest,
  GetUserVacationResponse,
  GetUserVacationsQuery,
  GetUserVacationsResponse,
  UpdateUserVacationRequest,
  UserVacationId,
} from '@/entities/user-vacation/types';

export const getUserVacation = async (
  id: UserVacationId,
): Promise<GetUserVacationResponse> => {
  return httpClient()
    .get(`user-vacations/${id}`)
    .json<GetUserVacationResponse>();
};

export const getUserVacations = async (
  query: GetUserVacationsQuery,
): Promise<GetUserVacationsResponse> => {
  return httpClient()
    .get('user-vacations', { searchParams: getQueryString(query) })
    .json<GetUserVacationsResponse>();
};

export const createUserVacation = async (
  request: CreateUserVacationRequest,
): Promise<GetUserVacationResponse> => {
  return httpClient()
    .post('user-vacations', { json: request })
    .json<GetUserVacationResponse>();
};

export const updateUserVacation = async (
  id: UserVacationId,
  request: UpdateUserVacationRequest,
): Promise<GetUserVacationResponse> => {
  return httpClient()
    .patch(`user-vacations/${id}`, { json: request })
    .json<GetUserVacationResponse>();
};

export const deleteUserVacation = async (id: UserVacationId): Promise<void> => {
  await httpClient().delete(`user-vacations/${id}`);
};
