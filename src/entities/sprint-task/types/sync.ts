export interface ImportSprintTaskFromTrackerRequest {
  userId: number;
  taskRef: string;
  sprintId: number;
  projectId: number;
}

export interface PullSprintTasksFromTrackerRequest {
  userId?: number | null;
  sprintId: number;
  projectId: number;
}

export type PushSprintTasksToTrackerRequest = PullSprintTasksFromTrackerRequest;
