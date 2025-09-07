import { httpClient } from '@/shared/api/http';
import type {
  CreateProjectRequest,
  GetProjectResponse,
  GetProjectsResponse,
  ProjectId,
  UpdateProjectRequest,
} from '@/entities/project/types';

export const getProject = async (
  id: ProjectId,
): Promise<GetProjectResponse> => {
  return httpClient().get(`projects/${id}`).json<GetProjectResponse>();
};

export const getProjects = async (): Promise<GetProjectsResponse> => {
  return httpClient().get('projects').json<GetProjectsResponse>();
};

export const createProject = async (
  request: CreateProjectRequest,
): Promise<GetProjectResponse> => {
  return httpClient()
    .post('projects', { json: request })
    .json<GetProjectResponse>();
};

export const updateProject = async (
  id: ProjectId,
  request: UpdateProjectRequest,
): Promise<GetProjectResponse> => {
  return httpClient()
    .patch(`projects/${id}`, { json: request })
    .json<GetProjectResponse>();
};

export const deleteProject = async (id: ProjectId): Promise<void> => {
  await httpClient().delete(`projects/${id}`);
};
