import type { UserId } from '@/entities/user/types';
import type { SprintId } from '@/entities/sprint/types';
import type { ProjectId } from '@/entities/project/types';

export interface ImportSprintTasksFromTrackerRequest {
  taskRef: string;
  sprintId: SprintId;
  projectId: ProjectId;
}

export interface ImportSprintTasksFromTrackerByUserRequest
  extends ImportSprintTasksFromTrackerRequest {
  userId: UserId;
}

export interface PullSprintTasksFromTrackerRequest {
  userId?: UserId | null;
  sprintId: SprintId;
  projectId: ProjectId;
}

export type PushSprintTasksToTrackerRequest = PullSprintTasksFromTrackerRequest;
