import {
  QueryClient,
  QueryClientProvider,
  type QueryKey,
} from '@tanstack/react-query';
import { renderHook } from '@testing-library/react';
import type { PropsWithChildren } from 'react';
import { expect, it, vi } from 'vitest';
import * as projects from '@/entities/project/api';
import * as projectSettings from '@/entities/project-settings/api';
import * as roles from '@/entities/role/api';
import * as rules from '@/entities/role-tracker-rule/api';
import * as sprints from '@/entities/sprint/api';
import * as tasks from '@/entities/sprint-task/api';
import * as users from '@/entities/user/api';
import * as vacations from '@/entities/user-vacation/api';
import { UserVacationReason } from '@/entities/user-vacation/types';
import { Tracker, TrackerFieldType } from '@/shared/constants';
import { installApi } from '@/test/fixtures/render';

const registerMutation = <Variables extends object>(
  title: string,
  useMutation: (options: { onSuccess: () => void }) => {
    mutateAsync: (variables: Variables) => Promise<unknown>;
  },
  variables: Variables,
  method: string,
  path: string,
  keys: QueryKey[],
  expectedPayload: unknown = 'request' in variables
    ? variables.request
    : undefined,
) => {
  it(title, async () => {
    const api = await installApi();
    const queryClient = new QueryClient();
    const invalidate = vi.spyOn(queryClient, 'invalidateQueries');
    const onSuccess = vi.fn();
    const wrapper = ({ children }: PropsWithChildren) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => useMutation({ onSuccess }), {
      wrapper,
    });

    await result.current.mutateAsync(variables);

    expect(api.requests[api.requests.length - 1]).toEqual({
      method,
      pathname: '/api/v1/' + path,
      search: '',
      payload: expectedPayload,
    });
    expect(invalidate.mock.calls).toEqual(
      keys.map((queryKey) => [{ queryKey }]),
    );
    expect(onSuccess).toHaveBeenCalledOnce();
    expect(api.unexpected).toEqual([]);
  });
};

registerMutation(
  'creates a project and invalidates the projects list',
  projects.useCreateProjectMutation,
  {
    request: { name: 'Beacon', tracker: Tracker.JIRA, trackerProjectId: 'BCN' },
  },
  'POST',
  'projects',
  [projects.projectsKeys.list()],
);
registerMutation(
  'updates a project and invalidates the projects list',
  projects.useUpdateProjectMutation,
  {
    id: 1,
    request: {
      name: 'Atlas Mobile',
      tracker: Tracker.JIRA,
      trackerProjectId: 'ATL',
    },
  },
  'PATCH',
  'projects/1',
  [projects.projectsKeys.list()],
);
registerMutation(
  'deletes a project and invalidates the projects list',
  projects.useDeleteProjectMutation,
  { id: 1 },
  'DELETE',
  'projects/1',
  [projects.projectsKeys.list()],
);
registerMutation(
  'updates and invalidates the project settings',
  projectSettings.useUpdateProjectSettingsMutation,
  {
    id: 1,
    request: {
      slackMentions: ['U003'],
      slackChannelWebhook: 'https://slack.example.com/hook',
    },
  },
  'PATCH',
  'project-settings/1',
  [projectSettings.projectSettingsKeys.detail(1)],
);

const roleRequest = {
  name: 'Engineer',
  hoursPerDay: 7,
  adjustmentHoursPerSprint: 1,
};
registerMutation(
  'creates a role and invalidates the roles list',
  roles.useCreateRoleMutation,
  { request: roleRequest },
  'POST',
  'roles',
  [roles.rolesKeys.list()],
);
registerMutation(
  'updates a role and invalidates the roles list',
  roles.useUpdateRoleMutation,
  { id: 1, request: roleRequest },
  'PATCH',
  'roles/1',
  [roles.rolesKeys.list()],
);
registerMutation(
  'deletes a role and invalidates the roles list',
  roles.useDeleteRoleMutation,
  { id: 1 },
  'DELETE',
  'roles/1',
  [roles.rolesKeys.list()],
);

const ruleRequest = {
  roleId: 1,
  tracker: Tracker.JIRA,
  trackerFieldId: 'customfield_10001',
  trackerFieldType: TrackerFieldType.ESTIMATE,
  trackerProjectId: 'ATL',
  trackerProjectKey: 'ATL',
  trackerIssueTypeId: '10001',
  trackerIssueTypeKey: 'Story',
};
registerMutation(
  'creates a Jira field rule',
  rules.useCreateRoleTrackerRuleMutation,
  { request: ruleRequest },
  'POST',
  'role-tracker-rules',
  [rules.roleTrackerRulesKeys.list()],
);
registerMutation(
  'updates a Jira field rule',
  rules.useUpdateRoleTrackerRuleMutation,
  { id: 1, request: ruleRequest },
  'PATCH',
  'role-tracker-rules/1',
  [rules.roleTrackerRulesKeys.list()],
);
registerMutation(
  'deletes a Jira field rule',
  rules.useDeleteRoleTrackerRuleMutation,
  { id: 1 },
  'DELETE',
  'role-tracker-rules/1',
  [rules.roleTrackerRulesKeys.list()],
);

const userRequest = {
  username: 'Maya',
  roleId: 1,
  slackId: 'U001',
  jiraAccountId: 'maya',
};
registerMutation(
  'creates a user and invalidates the users list',
  users.useCreateUserMutation,
  { request: userRequest },
  'POST',
  'users',
  [users.usersKeys.list()],
);
registerMutation(
  'updates a user and invalidates the users list',
  users.useUpdateUserMutation,
  { id: 1, request: userRequest },
  'PATCH',
  'users/1',
  [users.usersKeys.list()],
);
registerMutation(
  'deletes a user and invalidates the users list',
  users.useDeleteUserMutation,
  { id: 1 },
  'DELETE',
  'users/1',
  [users.usersKeys.list()],
);

const interval = { startDate: '2027-01-11', endDate: '2027-01-15' };
const vacationRequest = { ...interval, reason: UserVacationReason.VACATION };
registerMutation(
  'creates a vacation for a user',
  vacations.useCreateUserVacationMutation,
  { request: { ...vacationRequest, userId: 1 } },
  'POST',
  'user-vacations',
  [vacations.userVacationsKeys.list()],
);
registerMutation(
  'updates a vacation',
  vacations.useUpdateUserVacationMutation,
  { id: 1, request: vacationRequest },
  'PATCH',
  'user-vacations/1',
  [vacations.userVacationsKeys.list()],
);
registerMutation(
  'deletes a vacation',
  vacations.useDeleteUserVacationMutation,
  { id: 1 },
  'DELETE',
  'user-vacations/1',
  [vacations.userVacationsKeys.list()],
);

const sprintRequest = { ...interval, name: 'Next sprint' };
registerMutation(
  'creates a sprint with its project and participants',
  sprints.useCreateSprintMutation,
  { request: { ...sprintRequest, projectId: 1, users: [1, 2] } },
  'POST',
  'sprints',
  [sprints.sprintsKeys.list()],
);
registerMutation(
  'updates a sprint',
  sprints.useUpdateSprintMutation,
  { id: 1, request: sprintRequest },
  'PATCH',
  'sprints/1',
  [sprints.sprintsKeys.list()],
);
registerMutation(
  'deletes a sprint',
  sprints.useDeleteSprintMutation,
  { id: 1 },
  'DELETE',
  'sprints/1',
  [sprints.sprintsKeys.list()],
);
registerMutation(
  'refreshes sprint detail and capacity after changing participants',
  sprints.useSetSprintUsersMutation,
  { id: 1, request: { users: [2] } },
  'PUT',
  'sprints/1/users',
  [
    sprints.sprintsKeys.list(),
    sprints.sprintsKeys.detail(1),
    sprints.sprintsKeys.capacity(1),
  ],
);
registerMutation(
  'publishes a sprint capacity report',
  sprints.usePublishSprintCapacityReportMutation,
  { id: 1 },
  'POST',
  'sprints/1/publish-capacity-report',
  [sprints.sprintsKeys.capacity(1)],
  {},
);

const taskKeys = [
  tasks.sprintTasksKeys.list(),
  sprints.sprintsKeys.capacity(1),
];
registerMutation(
  'creates a task and refreshes its sprint capacity',
  tasks.useCreateSprintTaskMutation,
  {
    request: {
      key: 'ATL-13',
      name: 'Verify invoices',
      userId: 1,
      estimate: 6,
      sprintId: 1,
      important: false,
    },
  },
  'POST',
  'sprint-tasks',
  taskKeys,
);
registerMutation(
  'moves a task and refreshes capacity',
  tasks.useUpdateSprintTaskMutation,
  { id: 1, sprintId: 1, request: { userId: 2 } },
  'PATCH',
  'sprint-tasks/1',
  taskKeys,
);
registerMutation(
  'deletes a task and refreshes capacity',
  tasks.useDeleteSprintTaskMutation,
  { id: 1, sprintId: 1 },
  'DELETE',
  'sprint-tasks/1',
  taskKeys,
);
registerMutation(
  'clones tasks and invalidates capacity for the destination',
  tasks.useCloneSprintTasksMutation,
  {
    request: {
      sourceUserId: 1,
      sourceSprintId: 1,
      destinationUserId: 2,
      destinationSprintId: 2,
    },
  },
  'POST',
  'sprint-tasks/clone',
  [tasks.sprintTasksKeys.list(), sprints.sprintsKeys.capacity(2)],
);

const syncRequest = { sprintId: 1, projectId: 1 };
registerMutation(
  'pushes sprint tasks to Jira and refreshes capacity',
  tasks.usePushSprintTasksToTrackerMutation,
  { request: syncRequest },
  'POST',
  'sprint-tasks/push-to-tracker',
  taskKeys,
);
registerMutation(
  'pulls Jira tasks for the selected user',
  tasks.usePullSprintTasksFromTrackerMutation,
  { request: { ...syncRequest, userId: 2 } },
  'POST',
  'sprint-tasks/pull-from-tracker',
  taskKeys,
);
registerMutation(
  'imports a Jira issue for one user',
  tasks.useImportSprintTaskFromTrackerForUserMutation,
  { request: { ...syncRequest, taskRef: 'ATL-12', userId: 1 } },
  'POST',
  'sprint-tasks/import-from-tracker-for-user',
  taskKeys,
);
registerMutation(
  'imports a Jira issue for all sprint users',
  tasks.useImportSprintTasksFromTrackerForUsersMutation,
  { request: { ...syncRequest, taskRef: 'ATL-12' } },
  'POST',
  'sprint-tasks/import-from-tracker-for-users',
  taskKeys,
);
registerMutation(
  'imports all Jira issues for the sprint',
  tasks.useImportSprintTasksFromTrackerForSprintMutation,
  { request: syncRequest },
  'POST',
  'sprint-tasks/import-from-tracker-for-sprint',
  taskKeys,
);
