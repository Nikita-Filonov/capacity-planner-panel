import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import HomePage from '@/pages/home/home-page/ui';
import ProjectsPage from '@/pages/projects/projects-page/ui';
import SprintsPage from '@/pages/sprints/sprints-page/ui';
import SprintDetailsPage from '@/pages/sprints/sprint-details-page/ui';
import RolesPage from '@/pages/roles/roles-page/ui';
import RoleTrackerRulesPage from '@/pages/roles/role-tracker-rules-page/ui';
import UsersPage from '@/pages/users/users-page/ui';
import UserVacationsPage from '@/pages/users/user-vacations-page/ui';
import { AppRoutes } from '@/shared/routing';
import { sprint, vacation } from '@/test/fixtures/demo';
import { installApi, renderPage } from '@/test/fixtures/render';

const menu = async (
  user: ReturnType<typeof renderPage>['user'],
  row: RegExp,
  action: string,
) => {
  await screen.findAllByText(row);
  const item = screen
    .getAllByRole('listitem')
    .find(
      (element) =>
        row.test(element.textContent ?? '') &&
        within(element).queryByTestId('MoreHorizIcon'),
    );
  if (!item) throw new Error(`Row not found: ${row}`);
  await user.click(within(item).getByTestId('MoreHorizIcon'));
  await user.click(await screen.findByRole('menuitem', { name: action }));
  return screen.findByRole('dialog');
};

describe('Capacity Planner pages', () => {
  let api: Awaited<ReturnType<typeof installApi>>;

  beforeEach(async () => {
    api = await installApi();
  });

  it.each([
    { path: AppRoutes.HOME, url: '/', Page: HomePage, row: /Atlas Checkout/ },
    {
      path: AppRoutes.PROJECTS,
      url: '/projects',
      Page: ProjectsPage,
      row: /Atlas Checkout/,
    },
    {
      path: AppRoutes.SPRINTS,
      url: '/projects/1/sprints',
      Page: SprintsPage,
      row: /Checkout launch/,
    },
    {
      path: AppRoutes.SPRINT_DETAILS,
      url: '/projects/1/sprints/1',
      Page: SprintDetailsPage,
      row: /Verify payments/,
    },
    { path: AppRoutes.USERS, url: '/users', Page: UsersPage, row: /Maya Chen/ },
    {
      path: AppRoutes.USER_VACATIONS,
      url: '/users/1/vacations',
      Page: UserVacationsPage,
      row: /Vacation/i,
    },
    { path: AppRoutes.ROLES, url: '/roles', Page: RolesPage, row: /Engineer/ },
    {
      path: AppRoutes.ROLE_TRACKER_RULES,
      url: '/roles/1/tracker-rules',
      Page: RoleTrackerRulesPage,
      row: /ATL · Story/,
    },
  ])('loads data at $url', async ({ path, url, Page, row }) => {
    renderPage(path, url, <Page />);
    expect(
      (await screen.findAllByText(row)).some((element) =>
        element.textContent?.match(row),
      ),
    ).toBe(true);
    expect(api.unexpected).toEqual([]);
  });

  it('shows project details and navigates to its sprint list', async () => {
    const { user, router } = renderPage(
      AppRoutes.PROJECTS,
      '/projects',
      <ProjectsPage />,
    );
    await screen.findByText(/Atlas Checkout/);
    const dialog = await menu(user, /Atlas Checkout/, 'Details');
    expect(await within(dialog).findByText('Atlas Checkout')).toBeVisible();
    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }));
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
    await user.click(screen.getByText(/Atlas Checkout/));
    expect(router.state.location.pathname).toBe('/projects/1/sprints');
  });

  it('creates, edits, and deletes a project and refreshes the list', async () => {
    const { user } = renderPage(
      AppRoutes.PROJECTS,
      '/projects',
      <ProjectsPage />,
    );
    await screen.findByText(/Atlas Checkout/);
    await user.click(screen.getByTestId('AddIcon'));
    const create = await screen.findByRole('dialog');
    await user.type(
      within(create).getByRole('textbox', { name: 'Name' }),
      'New checkout',
    );
    await user.type(
      within(create).getByRole('textbox', { name: 'Tracker project id' }),
      'NEW',
    );
    await user.click(within(create).getByRole('button', { name: 'Confirm' }));
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
    await screen.findByText(/New checkout/);
    expect(api.requests).toContainEqual(
      expect.objectContaining({
        method: 'POST',
        pathname: '/api/v1/projects',
        payload: {
          name: 'New checkout',
          tracker: 'JIRA',
          trackerProjectId: 'NEW',
        },
      }),
    );

    const edit = await menu(user, /New checkout/, 'Edit');
    const name = within(edit).getByRole('textbox', { name: 'Name' });
    await user.clear(name);
    await user.type(name, 'Renamed checkout');
    await user.click(within(edit).getByRole('button', { name: 'Confirm' }));
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
    await screen.findByText(/Renamed checkout/);

    const remove = await menu(user, /Renamed checkout/, 'Delete');
    await user.click(within(remove).getByRole('button', { name: 'Confirm' }));
    await waitFor(() =>
      expect(screen.queryByText(/Renamed checkout/)).not.toBeInTheDocument(),
    );
    expect(api.unexpected).toEqual([]);
  });

  it.each([
    {
      path: AppRoutes.ROLES,
      url: '/roles',
      Page: RolesPage,
      row: /Engineer/,
      detail: 'Engineer',
      title: 'Update role',
    },
    {
      path: AppRoutes.USERS,
      url: '/users',
      Page: UsersPage,
      row: /Maya Chen/,
      detail: 'Maya Chen',
      title: 'Update user',
    },
    {
      path: AppRoutes.SPRINTS,
      url: '/projects/1/sprints',
      Page: SprintsPage,
      row: /Checkout launch/,
      detail: 'Checkout launch',
      title: 'Update sprint',
    },
    {
      path: AppRoutes.USER_VACATIONS,
      url: '/users/1/vacations',
      Page: UserVacationsPage,
      row: /Vacation/i,
      detail: '2027-01-12',
      title: 'Update user vacation',
    },
    {
      path: AppRoutes.ROLE_TRACKER_RULES,
      url: '/roles/1/tracker-rules',
      Page: RoleTrackerRulesPage,
      row: /ATL · Story/,
      detail: 'assignee',
      title: 'Update role tracker rule',
    },
  ])(
    'opens details, edit and delete dialogs at $url',
    async ({ path, url, Page, row, detail, title }) => {
      const { user } = renderPage(path, url, <Page />);
      await screen.findAllByText(row);

      let dialog = await menu(user, row, 'Details');
      expect(
        (await within(dialog).findAllByText(detail)).length,
      ).toBeGreaterThan(0);
      await user.click(within(dialog).getByRole('button', { name: 'Cancel' }));
      await waitFor(() =>
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
      );

      dialog = await menu(user, row, 'Edit');
      expect(within(dialog).getByText(title)).toBeVisible();
      await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
      await waitFor(() =>
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
      );
      expect(api.requests.some((request) => request.method === 'PATCH')).toBe(
        true,
      );

      dialog = await menu(user, row, 'Delete');
      expect(within(dialog).getByText(/irreversible/i)).toBeVisible();
      await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
      await waitFor(() =>
        expect(
          api.requests.some((request) => request.method === 'DELETE'),
        ).toBe(true),
      );
      expect(api.unexpected).toEqual([]);
    },
  );

  it('creates a role from text and numeric inputs', async () => {
    const { user } = renderPage(AppRoutes.ROLES, '/roles', <RolesPage />);
    await screen.findByText(/Engineer/);
    await user.click(screen.getByTestId('AddIcon'));
    const dialog = await screen.findByRole('dialog');
    await user.type(
      within(dialog).getByRole('textbox', { name: 'Name' }),
      'Tester',
    );
    fireEvent.change(
      within(dialog).getByRole('spinbutton', { name: 'Hours per day' }),
      { target: { value: '5' } },
    );
    fireEvent.change(
      within(dialog).getByRole('spinbutton', {
        name: 'Adjustment hours per sprint',
      }),
      { target: { value: '3' } },
    );
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    await screen.findByText(/Tester/);
    expect(api.requests).toContainEqual(
      expect.objectContaining({
        method: 'POST',
        pathname: '/api/v1/roles',
        payload: {
          name: 'Tester',
          hoursPerDay: 5,
          adjustmentHoursPerSprint: 3,
        },
      }),
    );
  });

  it('creates a user with a selected role and tracker IDs', async () => {
    const { user } = renderPage(AppRoutes.USERS, '/users', <UsersPage />);
    await screen.findByText(/Maya Chen/);
    await user.click(screen.getByTestId('AddIcon'));
    const dialog = await screen.findByRole('dialog');
    await user.type(
      await within(dialog).findByRole('textbox', { name: 'Username' }),
      'Nora',
    );
    await user.click(
      within(dialog).getByRole('combobox', { name: 'Select role' }),
    );
    await user.click(await screen.findByRole('option', { name: /Engineer/ }));
    await user.type(
      within(dialog).getByRole('textbox', { name: 'Slack id' }),
      'U003',
    );
    await user.type(
      within(dialog).getByRole('textbox', { name: 'Jira account id' }),
      'nora',
    );
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    await screen.findByText(/Nora/);
    expect(api.requests).toContainEqual(
      expect.objectContaining({
        method: 'POST',
        pathname: '/api/v1/users',
        payload: {
          username: 'Nora',
          roleId: 1,
          slackId: 'U003',
          jiraAccountId: 'nora',
        },
      }),
    );
  });

  it('creates a sprint with default dates and the chosen participants', async () => {
    const { user } = renderPage(
      AppRoutes.SPRINTS,
      '/projects/1/sprints',
      <SprintsPage />,
    );
    await screen.findByText(/Checkout launch/);
    await user.click(screen.getByTestId('AddIcon'));
    const dialog = await screen.findByRole('dialog');
    const name = await within(dialog).findByRole('textbox', { name: 'Name' });
    await user.clear(name);
    await user.type(name, 'Checkout follow-up');
    const member = await within(dialog).findByText(/Maya Chen/);
    await user.click(within(member.closest('li')!).getByRole('checkbox'));
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    await screen.findByText(/Checkout follow-up/);
    expect(api.requests).toContainEqual(
      expect.objectContaining({
        method: 'POST',
        pathname: '/api/v1/sprints',
        payload: {
          name: 'Checkout follow-up',
          projectId: 1,
          users: [1],
          startDate: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
          endDate: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
        },
      }),
    );
  });

  it('submits edited sprint dates and keeps the previous date when its field is cleared', async () => {
    const { user } = renderPage(
      AppRoutes.SPRINTS,
      '/projects/1/sprints',
      <SprintsPage />,
    );
    const dialog = await menu(user, /Checkout launch/, 'Edit');
    const start = within(dialog).getByRole('group', { name: 'Start date' });
    await user.click(within(start).getByRole('spinbutton', { name: 'Day' }));
    await user.keyboard('{Backspace}');

    const [startCalendar, endCalendar] = within(dialog).getAllByRole('button', {
      name: /choose date/i,
    });
    await user.click(startCalendar);
    let calendar = await screen.findByRole('grid');
    await user.click(within(calendar).getByRole('gridcell', { name: '12' }));
    await user.click(endCalendar);
    calendar = await screen.findByRole('grid');
    await user.click(within(calendar).getByRole('gridcell', { name: '21' }));

    const end = within(dialog).getByRole('group', { name: 'End date' });
    await user.click(within(end).getByRole('spinbutton', { name: 'Day' }));
    await user.keyboard('{Backspace}');
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    await waitFor(() =>
      expect(api.requests).toContainEqual(
        expect.objectContaining({
          method: 'PATCH',
          pathname: `/api/v1/sprints/${sprint.id}`,
          payload: {
            name: sprint.name,
            startDate: '2027-01-12',
            endDate: '2027-01-21',
          },
        }),
      ),
    );
  });

  it('creates a vacation with the selected reason and default date range', async () => {
    const { user } = renderPage(
      AppRoutes.USER_VACATIONS,
      '/users/1/vacations',
      <UserVacationsPage />,
    );
    await screen.findAllByText(/Vacation/i);
    await user.click(screen.getByTestId('AddIcon'));
    const dialog = await screen.findByRole('dialog');
    await user.click(
      within(dialog).getByRole('combobox', { name: 'Select reason' }),
    );
    await user.click(await screen.findByRole('option', { name: /Day off/i }));
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
    expect(api.requests).toContainEqual(
      expect.objectContaining({
        method: 'POST',
        pathname: '/api/v1/user-vacations',
        payload: {
          reason: 'DAY_OFF',
          userId: 1,
          startDate: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
          endDate: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
        },
      }),
    );
  });

  it('submits calendar dates and preserves the last selected vacation reason', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2027, 0, 11, 12));
    try {
      const { user } = renderPage(
        AppRoutes.USER_VACATIONS,
        '/users/1/vacations',
        <UserVacationsPage />,
      );
      await screen.findAllByText(/Vacation/i);
      await user.click(screen.getByTestId('AddIcon'));
      const dialog = await screen.findByRole('dialog');
      const reason = within(dialog).getByRole('combobox', {
        name: 'Select reason',
      });
      await user.click(reason);
      await user.click(await screen.findByRole('option', { name: /Day off/i }));
      await user.click(reason);
      await user.click(
        await screen.findByRole('option', { name: /Select reason/i }),
      );
      expect(reason).toHaveTextContent(/Day off/i);

      const [startCalendar, endCalendar] = within(dialog).getAllByRole(
        'button',
        {
          name: /choose date/i,
        },
      );
      await user.click(startCalendar);
      let calendar = await screen.findByRole('grid');
      await user.click(within(calendar).getByRole('gridcell', { name: '13' }));
      await user.click(endCalendar);
      calendar = await screen.findByRole('grid');
      await user.click(within(calendar).getByRole('gridcell', { name: '15' }));
      await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
      await waitFor(() =>
        expect(api.requests).toContainEqual(
          expect.objectContaining({
            method: 'POST',
            pathname: '/api/v1/user-vacations',
            payload: {
              userId: vacation.userId,
              reason: 'DAY_OFF',
              startDate: '2027-01-13',
              endDate: '2027-01-15',
            },
          }),
        ),
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it('saves Slack settings from the project menu', async () => {
    const { user } = renderPage(
      AppRoutes.PROJECTS,
      '/projects',
      <ProjectsPage />,
    );
    const dialog = await menu(user, /Atlas Checkout/, 'Settings');
    const webhook = await within(dialog).findByRole('textbox', {
      name: 'Slack channel webhook',
    });
    await user.clear(webhook);
    await user.type(webhook, 'https://slack.example.com/reports');
    await user.type(
      within(dialog).getByRole('combobox', { name: 'Slack mentions' }),
      'U003{Enter}',
    );
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
    expect(api.requests).toContainEqual(
      expect.objectContaining({
        method: 'PATCH',
        pathname: '/api/v1/project-settings/1',
        payload: {
          slackChannelWebhook: 'https://slack.example.com/reports',
          slackMentions: ['U001', 'U003'],
        },
      }),
    );
  });

  it('shows validation errors, then submits corrected project data', async () => {
    const { user } = renderPage(
      AppRoutes.PROJECTS,
      '/projects',
      <ProjectsPage />,
    );
    await screen.findByText(/Atlas Checkout/);
    api.nextReplies.set('POST /api/v1/projects', {
      status: 422,
      body: { detail: [{ loc: ['body', 'name'], msg: 'Name is required' }] },
    });
    await user.click(screen.getByTestId('AddIcon'));
    const dialog = await screen.findByRole('dialog');
    await user.type(
      within(dialog).getByRole('textbox', { name: 'Tracker project id' }),
      'BCN',
    );
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    expect(await within(dialog).findByText('Name is required')).toBeVisible();
    await user.type(
      within(dialog).getByRole('textbox', { name: 'Name' }),
      'Beacon',
    );
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    expect(await screen.findByText(/Beacon/)).toBeVisible();
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
  });

  it('creates a tracker estimate rule from the role-specific list', async () => {
    const { user } = renderPage(
      AppRoutes.ROLE_TRACKER_RULES,
      '/roles/1/tracker-rules',
      <RoleTrackerRulesPage />,
    );
    await screen.findByText(/ATL · Story/);
    await user.click(screen.getByTestId('AddIcon'));
    const dialog = await screen.findByRole('dialog');
    await user.click(
      within(dialog).getByRole('combobox', { name: 'Select filed type' }),
    );
    await user.click(await screen.findByRole('option', { name: 'Estimate' }));
    for (const [label, value] of [
      ['Tracker field id', 'customfield_10101'],
      ['Tracker project id', 'ATL'],
      ['Tracker project key', 'ATL'],
      ['Tracker issue type id', '10002'],
      ['Tracker issue type key', 'Task'],
    ]) {
      await user.type(
        within(dialog).getByRole('textbox', { name: label }),
        value,
      );
    }
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
    expect(api.requests).toContainEqual(
      expect.objectContaining({
        method: 'POST',
        pathname: '/api/v1/role-tracker-rules',
        payload: expect.objectContaining({
          roleId: 1,
          trackerFieldType: 'estimate',
          trackerFieldId: 'customfield_10101',
        }),
      }),
    );
  });

  it('shows the empty projects list when the API returns no projects', async () => {
    api.nextReplies.set('GET /api/v1/projects', {
      status: 200,
      body: { projects: [] },
    });
    renderPage(AppRoutes.PROJECTS, '/projects', <ProjectsPage />);
    expect(await screen.findByText(/no projects/i)).toBeVisible();
  });
});
