import type { UserId } from '@/entities/user/types';

export type UserVacationId = number;

export enum UserVacationReason {
  OTHER = 'OTHER',
  DAY_OFF = 'DAY_OFF',
  HOLIDAY = 'HOLIDAY',
  VACATION = 'VACATION',
  SICK_LEAVE = 'SICK_LEAVE',
  OUT_OF_OFFICE = 'OUT_OF_OFFICE',
}

export interface UserVacation {
  id: UserVacationId;
  reason: UserVacationReason;
  userId: number;
  endDate: string;
  startDate: string;
}

export interface CreateUserVacationRequest {
  reason: UserVacationReason;
  userId: number;
  endDate: string;
  startDate: string;
}

export interface UpdateUserVacationRequest {
  reason: UserVacationReason;
  endDate: string;
  startDate: string;
}

export interface GetUserVacationsQuery extends Record<string, unknown> {
  userId: UserId;
}

export interface GetUserVacationResponse {
  vacation: UserVacation;
}

export interface GetUserVacationsResponse {
  vacations: UserVacation[];
}
