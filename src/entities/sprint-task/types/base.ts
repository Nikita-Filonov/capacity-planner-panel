import { TimeUnit, Tracker } from '@/shared/constants';
import type { UserId } from '@/entities/user/types';
import type { SprintId } from '@/entities/sprint/types';

export type SprintTaskId = number;

export interface SprintTask {
  id: SprintTaskId;
  key: string;
  url: string;
  name: string | null;
  units: TimeUnit;
  userId: SprintId;
  tracker: Tracker;
  estimate: number;
  sprintId: SprintId;
  important: boolean;
}

export interface CreateSprintTaskRequest {
  key: string;
  name: string | null;
  userId: SprintId;
  estimate: number;
  sprintId: SprintId;
  important: boolean;
}

export interface UpdateSprintTaskRequest {
  key?: string;
  name?: string | null;
  userId?: UserId;
  estimate?: number;
  important?: boolean;
}

export interface GetSprintTaskResponse {
  task: SprintTask;
}

export interface GetSprintTasksQuery extends Record<string, unknown> {
  userId?: UserId | null;
  sprintId: SprintId;
}

export interface GetSprintTasksResponse {
  tasks: SprintTask[];
}
