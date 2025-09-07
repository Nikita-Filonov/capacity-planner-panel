import { getQueryString, httpClient } from '@/shared/api/http';
import type {
  CloneSprintTasksRequest,
  CreateSprintTaskRequest,
  GetSprintTaskResponse,
  GetSprintTasksQuery,
  GetSprintTasksResponse,
  ImportSprintTaskFromTrackerForUserRequest,
  ImportSprintTasksFromTrackerForSprintRequest,
  ImportSprintTasksFromTrackerForUsersRequest,
  PullSprintTasksFromTrackerRequest,
  PushSprintTasksToTrackerRequest,
  SprintTaskId,
  UpdateSprintTaskRequest,
} from '@/entities/sprint-task/types';

export const getSprintTask = async (
  id: SprintTaskId,
): Promise<GetSprintTaskResponse> => {
  return httpClient().get(`sprint-tasks/${id}`).json<GetSprintTaskResponse>();
};

export const getSprintTasks = async (
  query: GetSprintTasksQuery,
): Promise<GetSprintTasksResponse> => {
  return httpClient()
    .get('sprint-tasks', { searchParams: getQueryString(query) })
    .json<GetSprintTasksResponse>();
};

export const createSprintTask = async (
  request: CreateSprintTaskRequest,
): Promise<GetSprintTaskResponse> => {
  return httpClient()
    .post('sprint-tasks', { json: request })
    .json<GetSprintTaskResponse>();
};

export const updateSprintTask = async (
  id: SprintTaskId,
  request: UpdateSprintTaskRequest,
): Promise<GetSprintTaskResponse> => {
  return httpClient()
    .patch(`sprint-tasks/${id}`, { json: request })
    .json<GetSprintTaskResponse>();
};

export const deleteSprintTask = async (id: SprintTaskId): Promise<void> => {
  await httpClient().delete(`sprint-tasks/${id}`);
};

export const cloneSprintTasks = async (
  request: CloneSprintTasksRequest,
): Promise<GetSprintTasksResponse> => {
  return httpClient()
    .post('sprint-tasks/clone', { json: request })
    .json<GetSprintTasksResponse>();
};

export const pushSprintTasksToTracker = async (
  request: PushSprintTasksToTrackerRequest,
): Promise<GetSprintTasksResponse> => {
  return httpClient()
    .post('sprint-tasks/push-to-tracker', { json: request })
    .json<GetSprintTasksResponse>();
};

export const pullSprintTasksFromTracker = async (
  request: PullSprintTasksFromTrackerRequest,
): Promise<GetSprintTasksResponse> => {
  return httpClient()
    .post('sprint-tasks/pull-from-tracker', { json: request })
    .json<GetSprintTasksResponse>();
};

export const importSprintTaskFromTrackerForUser = async (
  request: ImportSprintTaskFromTrackerForUserRequest,
): Promise<GetSprintTaskResponse> => {
  return httpClient()
    .post('sprint-tasks/import-from-tracker-for-user', { json: request })
    .json<GetSprintTaskResponse>();
};

export const importSprintTasksFromTrackerForUsers = async (
  request: ImportSprintTasksFromTrackerForUsersRequest,
): Promise<GetSprintTasksResponse> => {
  return httpClient()
    .post('sprint-tasks/import-from-tracker-for-users', { json: request })
    .json<GetSprintTasksResponse>();
};

export const importSprintTasksFromTrackerForSprint = async (
  request: ImportSprintTasksFromTrackerForSprintRequest,
): Promise<GetSprintTasksResponse> => {
  return httpClient()
    .post('sprint-tasks/import-from-tracker-for-sprint', { json: request })
    .json<GetSprintTasksResponse>();
};
