import type { SimpleUser } from '@/entities/user/types';
import type { ProjectId } from '@/entities/project/types';

export type SprintId = number;

export interface Sprint {
  id: SprintId;
  name: string;
  users: SimpleUser[];
  endDate: string;
  startDate: string;
}

export interface CreateSprintRequest {
  name: string;
  users: number[];
  endDate: string;
  startDate: string;
  projectId: number;
}

export interface UpdateSprintRequest {
  name: string;
  endDate: string;
  startDate: string;
}

export interface GetSprintResponse {
  sprint: Sprint;
}

export interface GetSprintsQuery extends Record<string, number> {
  projectId: ProjectId;
}

export interface GetSprintsResponse {
  sprints: Sprint[];
}
