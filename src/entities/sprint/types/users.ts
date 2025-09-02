import type { UserId } from '@/entities/user/types';

export interface SetSprintUsersRequest {
  users: UserId[];
}
