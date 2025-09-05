import { Tracker } from '@/shared/constants';

export type ProjectId = number;

export interface Project {
  id: ProjectId;
  name: string;
  tracker: Tracker;
  trackerProjectId: string;
}

export interface GetProjectResponse {
  project: Project;
}

export interface GetProjectsResponse {
  projects: Project[];
}

export interface CreateProjectRequest {
  name: string;
  tracker: Tracker;
  trackerProjectId: string;
}

export type UpdateProjectRequest = CreateProjectRequest;
