import { screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import SprintDetailsPage from '@/pages/sprints/sprint-details-page/ui';
import { AppRoutes } from '@/shared/routing';
import { installApi, renderPage } from '@/test/fixtures/render';

describe('Sprint planning flows', () => {
  let api: Awaited<ReturnType<typeof installApi>>;

  beforeEach(async () => {
    api = await installApi();
  });

  const openSprint = async () => {
    const result = renderPage(
      AppRoutes.SPRINT_DETAILS,
      '/projects/1/sprints/1',
      <SprintDetailsPage />,
    );
    await screen.findByText(/Verify payments/);
    return result;
  };

  const close = () =>
    waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

  it.each([
    ['ViewKanbanOutlinedIcon', 'import-from-tracker-for-sprint'],
    ['UploadOutlinedIcon', 'push-to-tracker'],
    ['DownloadOutlinedIcon', 'pull-from-tracker'],
  ])(
    'confirms a sprint-wide tracker action from %s',
    async (icon, endpoint) => {
      const { user } = await openSprint();
      await user.click(screen.getByTestId(icon));
      const dialog = await screen.findByRole('dialog');
      await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
      await close();
      expect(api.requests).toContainEqual(
        expect.objectContaining({
          method: 'POST',
          pathname: `/api/v1/sprint-tasks/${endpoint}`,
          payload: { sprintId: 1, projectId: 1 },
        }),
      );
      expect(api.unexpected).toEqual([]);
    },
  );

  it('publishes a Slack report from the sprint toolbar', async () => {
    const { user } = await openSprint();
    const heading = screen.getByText('Sprint tasks by users');
    const toolbar = within(heading.parentElement!);
    // The Slack SVG is the only custom icon in this toolbar.
    const slack = toolbar
      .getAllByRole('button')
      .find((button) => button.querySelector('svg:not([data-testid])'));
    expect(slack).toBeDefined();
    await user.click(slack!);
    const dialog = await screen.findByRole('dialog', {
      name: 'Publish sprint capacity report?',
    });
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    await close();
    expect(api.requests).toContainEqual(
      expect.objectContaining({
        method: 'POST',
        pathname: '/api/v1/sprints/1/publish-capacity-report',
        payload: {},
      }),
    );
  });

  it('imports a task for one user and separately imports it for the whole sprint', async () => {
    const { user } = await openSprint();
    const references = screen.getAllByRole('textbox', {
      name: 'Task reference',
    });
    const buttons = screen.getAllByRole('button', { name: 'Import' });
    await user.type(references[0], 'ATL-12');
    await user.click(buttons[0]);
    await waitFor(() =>
      expect(api.requests).toContainEqual(
        expect.objectContaining({
          method: 'POST',
          pathname: '/api/v1/sprint-tasks/import-from-tracker-for-users',
          payload: { sprintId: 1, projectId: 1, taskRef: 'ATL-12' },
        }),
      ),
    );
    await user.type(references[1], 'ATL-12');
    await user.click(buttons[1]);
    await waitFor(() =>
      expect(api.requests).toContainEqual(
        expect.objectContaining({
          method: 'POST',
          pathname: '/api/v1/sprint-tasks/import-from-tracker-for-user',
          payload: { sprintId: 1, projectId: 1, userId: 1, taskRef: 'ATL-12' },
        }),
      ),
    );
  });

  it('changes sprint membership from the capacity page', async () => {
    const { user } = await openSprint();
    await user.click(screen.getByTestId('PeopleAltOutlinedIcon'));
    const dialog = await screen.findByRole('dialog');
    const leo = await within(dialog).findByText(/Leo Rivera/);
    const row = leo.closest('li')!;
    await user.click(within(row).getByRole('checkbox'));
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    await close();
    expect(api.requests).toContainEqual(
      expect.objectContaining({
        method: 'PUT',
        pathname: '/api/v1/sprints/1/users',
        payload: { users: [1] },
      }),
    );
  });

  it('clones tasks from a selected project, sprint and user', async () => {
    const { user } = await openSprint();
    const taskHeaders = screen.getAllByText('Tasks', { exact: true });
    await user.click(
      within(taskHeaders[0].parentElement!).getByTestId('ContentCopyIcon'),
    );
    const dialog = await screen.findByRole('dialog', {
      name: 'Clone sprint tasks',
    });
    await user.click(
      within(dialog).getByRole('combobox', { name: 'Select project' }),
    );
    await user.click(
      await screen.findByRole('option', { name: /Atlas Checkout/ }),
    );
    await waitFor(() =>
      expect(
        within(dialog).getByRole('combobox', { name: 'Select sprint' }),
      ).toBeEnabled(),
    );
    await user.click(
      within(dialog).getByRole('combobox', { name: 'Select sprint' }),
    );
    await user.click(
      await screen.findByRole('option', { name: /Next sprint/ }),
    );
    await user.click(
      within(dialog).getByRole('combobox', { name: 'Select user' }),
    );
    await user.click(await screen.findByRole('option', { name: /Leo Rivera/ }));
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    await close();
    expect(api.requests).toContainEqual(
      expect.objectContaining({
        method: 'POST',
        pathname: '/api/v1/sprint-tasks/clone',
        payload: {
          sourceUserId: 2,
          sourceSprintId: 2,
          destinationUserId: 1,
          destinationSprintId: 1,
        },
      }),
    );
  });

  it('creates an important task for the selected participant', async () => {
    const { user } = await openSprint();
    const header = screen.getAllByText('Tasks', { exact: true })[0];
    await user.click(within(header.parentElement!).getByTestId('AddIcon'));
    const dialog = await screen.findByRole('dialog', {
      name: 'Create sprint task',
    });
    await user.type(
      within(dialog).getByRole('textbox', { name: 'Key' }),
      'ATL-19',
    );
    await user.type(
      within(dialog).getByRole('textbox', { name: 'Name' }),
      'Review refunds',
    );
    await user.clear(
      within(dialog).getByRole('spinbutton', { name: 'Estimate' }),
    );
    await user.type(
      within(dialog).getByRole('spinbutton', { name: 'Estimate' }),
      '6',
    );
    await user.click(
      within(dialog).getByRole('checkbox', { name: 'Important' }),
    );
    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }));
    await close();
    expect(await screen.findByText(/ATL-19.*Review refunds/)).toBeVisible();
    expect(api.requests).toContainEqual(
      expect.objectContaining({
        method: 'POST',
        pathname: '/api/v1/sprint-tasks',
        payload: {
          key: 'ATL-19',
          name: 'Review refunds',
          estimate: 6,
          sprintId: 1,
          userId: 1,
          important: true,
        },
      }),
    );
  });

  it('keeps the task form open after a duplicate key and lets the user retry', async () => {
    const { user } = await openSprint();
    const header = screen.getAllByText('Tasks', { exact: true })[0];
    await user.click(within(header.parentElement!).getByTestId('AddIcon'));
    const dialog = await screen.findByRole('dialog', {
      name: 'Create sprint task',
    });
    const key = within(dialog).getByRole('textbox', { name: 'Key' });
    await user.type(key, 'ATL-12');
    api.nextReplies.set('POST /api/v1/sprint-tasks', {
      status: 409,
      body: { detail: 'Task already exists' },
    });
    const confirm = within(dialog).getByRole('button', { name: 'Confirm' });
    await user.click(confirm);
    expect(await screen.findByText('Task already exists')).toBeVisible();
    expect(dialog).toBeVisible();
    expect(key).toHaveValue('ATL-12');

    await user.clear(key);
    await user.type(key, 'ATL-19');
    await user.click(confirm);
    await close();
    expect(await screen.findByText(/ATL-19/)).toBeVisible();
  });

  it('marks a task, copies its Jira link, then opens, edits and deletes the task', async () => {
    const { user } = await openSprint();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText');
    const rowMenu = async (name: RegExp) => {
      const label = await screen.findByText(/ATL-12/);
      const row = label.closest('li')!;
      await user.click(within(row).getByTestId('MoreHorizIcon'));
      await user.click(await screen.findByRole('menuitem', { name }));
      await waitFor(() =>
        expect(screen.queryByRole('menu')).not.toBeInTheDocument(),
      );
    };
    await rowMenu(/copy tracker url/i);
    expect(writeText).toHaveBeenCalledWith(
      'https://jira.example.com/browse/ATL-12',
    );
    await rowMenu(/important/i);
    await waitFor(() =>
      expect(api.requests).toContainEqual(
        expect.objectContaining({
          method: 'PATCH',
          pathname: '/api/v1/sprint-tasks/1',
          payload: { important: false },
        }),
      ),
    );
    await user.click(await screen.findByText(/Verify payments/));
    const edit = await screen.findByRole('dialog', {
      name: 'Update sprint task',
    });
    const name = within(edit).getByRole('textbox', { name: 'Name' });
    await user.clear(name);
    await user.type(name, 'Verify wallets');
    await user.click(within(edit).getByRole('button', { name: 'Confirm' }));
    await close();
    await screen.findByText(/Verify wallets/);

    await rowMenu(/delete/i);
    const remove = await screen.findByRole('dialog');
    await user.click(within(remove).getByRole('button', { name: 'Confirm' }));
    await close();
    await waitFor(() =>
      expect(screen.queryByText(/Verify wallets/)).not.toBeInTheDocument(),
    );
    expect(api.unexpected).toEqual([]);
  });
});
