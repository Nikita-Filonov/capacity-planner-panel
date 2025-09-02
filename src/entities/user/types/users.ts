import type { Role, RoleId } from '@/entities/role/types';
import type { UserVacation } from '@/entities/user-vacation/types';

export type UserId = number;

export interface SimpleUser {
  id: UserId;
  role: Role;
  slackId: string;
  username: string;
  jiraAccountId: string;
}

export interface FullUser extends SimpleUser {
  vacations: UserVacation[];
}

export interface CreateUserRequest {
  roleId: RoleId;
  slackId: string;
  username: string;
  jiraAccountId: string;
}

export interface UpdateUserRequest {
  roleId: RoleId;
  slackId: string;
  username: string;
  jiraAccountId: string;
}

export interface GetUserResponse {
  user: FullUser;
}

export interface GetUsersResponse {
  users: FullUser[];
}
