import { getQueryString, httpClient } from '@/shared/api/http';
import type {
  CreateSprintRequest,
  GetSprintCapacityResponse,
  GetSprintResponse,
  GetSprintsQuery,
  GetSprintsResponse,
  SetSprintUsersRequest,
  SprintId,
  UpdateSprintRequest,
} from '@/entities/sprint/types';

export const getSprint = async (id: SprintId): Promise<GetSprintResponse> => {
  return await httpClient().get(`sprints/${id}`).json<GetSprintResponse>();
};

export const getSprints = async (
  query: GetSprintsQuery,
): Promise<GetSprintsResponse> => {
  return await httpClient()
    .get('sprints', { searchParams: getQueryString(query) })
    .json<GetSprintsResponse>();
};

export const createSprint = async (
  request: CreateSprintRequest,
): Promise<GetSprintResponse> => {
  return await httpClient()
    .post('sprints', { json: request })
    .json<GetSprintResponse>();
};

export const updateSprint = async (
  id: SprintId,
  request: UpdateSprintRequest,
): Promise<GetSprintResponse> => {
  return await httpClient()
    .patch(`sprints/${id}`, { json: request })
    .json<GetSprintResponse>();
};

export const deleteSprint = async (id: SprintId): Promise<void> => {
  await httpClient().delete(`sprints/${id}`);
};

export const setSprintUsers = async (
  id: SprintId,
  request: SetSprintUsersRequest,
): Promise<GetSprintResponse> => {
  return await httpClient()
    .put(`sprints/${id}/users`, { json: request })
    .json<GetSprintResponse>();
};

export const getSprintCapacity = async (
  id: SprintId,
): Promise<GetSprintCapacityResponse> => {
  return await httpClient()
    .get(`sprints/${id}/capacity`)
    .json<GetSprintCapacityResponse>();
};

export const publishSprintCapacityReport = async (
  sprintId: SprintId,
): Promise<void> => {
  await httpClient().post(`sprints/${sprintId}/publish-capacity-report`, {
    json: {},
  });
};
