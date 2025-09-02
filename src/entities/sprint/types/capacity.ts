import { TimeUnit } from '@/shared/constants';

export interface SprintCapacity {
  plan: number;
  fact: number;
  delta: number;
  units: TimeUnit;
  utilization: number | null;
}

export type SprintCapacityByUser = Record<string, SprintCapacity>;

export interface GetSprintCapacityResponse {
  totalSprintCapacity: SprintCapacity;
  sprintCapacityByUser: SprintCapacityByUser;
}
