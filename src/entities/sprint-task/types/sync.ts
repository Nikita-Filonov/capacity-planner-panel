import type { UserId } from '@/entities/user/types';
import type { SprintId } from '@/entities/sprint/types';
import type { ProjectId } from '@/entities/project/types';

export interface ImportSprintTasksFromTrackerForSprintRequest {
  sprintId: SprintId;
  projectId: ProjectId;
}

export interface ImportSprintTasksFromTrackerForUsersRequest
  extends ImportSprintTasksFromTrackerForSprintRequest {
  taskRef: string;
}

export interface ImportSprintTaskFromTrackerForUserRequest
  extends ImportSprintTasksFromTrackerForUsersRequest {
  userId: UserId;
}

export interface PullSprintTasksFromTrackerRequest {
  userId?: UserId | null;
  sprintId: SprintId;
  projectId: ProjectId;
}

export type PushSprintTasksToTrackerRequest = PullSprintTasksFromTrackerRequest;
