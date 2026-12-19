import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState, type PropsWithChildren } from 'react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { AppThemeProvider } from '@/app/providers/theme';
import { NotificationsProvider } from '@/app/providers/notify';
import { SprintCapacityView } from '@/entities/sprint/ui';
import { TimeUnit } from '@/shared/constants/time-unit';
import { useAppNavigate } from '@/shared/routing/hooks';
import { BaseTabs } from '@/shared/ui/tab';
import { BaseMultipleInput } from '@/shared/ui/input';
import { ThemeToggleButton } from '@/shared/ui/theme';
import { DetailsView } from '@/shared/ui/views';
import { loadFromStorage, StorageKey } from '@/shared/libs/storage';
import { getDeltaColor } from '@/shared/libs/delta/color';
import { notify, notifySuccess } from '@/shared/notify';

it('navigates to every entity route using its route parameters', () => {
  const wrapper = ({ children }: PropsWithChildren) => (
    <MemoryRouter>{children}</MemoryRouter>
  );
  const { result } = renderHook(
    () => ({ go: useAppNavigate(), location: useLocation() }),
    { wrapper },
  );
  const scenarios = [
    [() => result.current.go.goProjects(), '/projects'],
    [
      () => result.current.go.goSprints({ projectId: '4' }),
      '/projects/4/sprints',
    ],
    [
      () =>
        result.current.go.goSprintDetails({ projectId: '4', sprintId: '8' }),
      '/projects/4/sprints/8',
    ],
    [() => result.current.go.goUsers(), '/users'],
    [
      () => result.current.go.goUserVacations({ userId: '2' }),
      '/users/2/vacations',
    ],
    [() => result.current.go.goRoles(), '/roles'],
    [
      () => result.current.go.goRoleTrackerRules({ roleId: '3' }),
      '/roles/3/tracker-rules',
    ],
    [() => result.current.go.goHome(), '/'],
  ] as const;
  for (const [navigate, address] of scenarios) {
    act(navigate);
    expect(result.current.location.pathname).toBe(address);
  }
});

it('shows only the active tab and switches after selection', async () => {
  const user = userEvent.setup();
  render(
    <BaseTabs
      tabs={[
        { label: 'Capacity', content: '32 hours' },
        { label: 'Vacations', content: 'Two days off' },
      ]}
    />,
  );
  expect(screen.getByText('32 hours')).toBeVisible();
  expect(screen.queryByText('Two days off')).not.toBeInTheDocument();
  await user.click(screen.getByRole('tab', { name: 'Vacations' }));
  expect(screen.getByText('Two days off')).toBeVisible();
  expect(screen.queryByText('32 hours')).not.toBeInTheDocument();
});

it('copies only allowed detail values and never renders hidden rows', async () => {
  const user = userEvent.setup();
  const writeText = vi.spyOn(navigator.clipboard, 'writeText');
  render(
    <DetailsView
      items={[
        {
          label: 'Reference',
          text: 'ATL-12',
          copyText: 'ATL-12',
          hint: 'Jira issue key',
        },
        { label: 'Assignee', content: <span>Maya</span> },
        { label: 'Unused' },
        { label: 'Internal', text: 'Hidden value', hidden: true },
      ]}
    />,
  );
  expect(screen.getByText('Maya')).toBeVisible();
  expect(screen.queryByText('Hidden value')).not.toBeInTheDocument();
  await user.click(screen.getByTestId('ContentCopyIcon'));
  expect(writeText).toHaveBeenCalledWith('ATL-12');
});

it('adds a free-form Slack mention and removes an existing chip', async () => {
  const user = userEvent.setup();
  const Mentions = () => {
    const [value, setValue] = useState(['U001']);
    return (
      <BaseMultipleInput label="Mentions" value={value} onChange={setValue} />
    );
  };
  render(<Mentions />);
  await user.type(
    screen.getByRole('combobox', { name: 'Mentions' }),
    'U002{Enter}',
  );
  expect(screen.getByText('U002')).toBeVisible();
  await user.click(
    screen.getByRole('button', { name: 'U001' }).querySelector('svg')!,
  );
  expect(screen.queryByText('U001')).not.toBeInTheDocument();
});

it('falls back for malformed stored preferences and persists toggled themes', async () => {
  localStorage.setItem(StorageKey.ThemeMode, 'broken');
  try {
    expect(
      loadFromStorage({ key: StorageKey.ThemeMode, fallback: 'dark' }),
    ).toBe('dark');
    const user = userEvent.setup();
    render(
      <AppThemeProvider>
        <ThemeToggleButton />
      </AppThemeProvider>,
    );
    await user.click(screen.getByRole('button'));
    expect(
      loadFromStorage({ key: StorageKey.ThemeMode, fallback: 'dark' }),
    ).toBe('light');
    await user.click(screen.getByRole('button'));
    expect(
      loadFromStorage({ key: StorageKey.ThemeMode, fallback: 'light' }),
    ).toBe('dark');
  } finally {
    localStorage.removeItem(StorageKey.ThemeMode);
  }
});

it('shows a notification and dismisses it with the close action', async () => {
  const user = userEvent.setup();
  render(<NotificationsProvider />);
  act(() => notifySuccess('Report sent'));
  expect(await screen.findByRole('alert')).toHaveTextContent('Report sent');
  await user.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('alert')).not.toBeVisible();
});

it('keeps a notification after clicking outside and dismisses it after its timeout', () => {
  vi.useFakeTimers();
  try {
    render(
      <NotificationsProvider>
        <button>Outside notification</button>
      </NotificationsProvider>,
    );
    act(() => notify('Report could not be sent'));
    act(() => vi.advanceTimersByTime(100));
    fireEvent.click(
      screen.getByRole('button', { name: 'Outside notification' }),
    );
    expect(screen.getByRole('alert')).toBeVisible();

    act(() => vi.advanceTimersByTime(3900));
    act(() => vi.runOnlyPendingTimers());
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  } finally {
    vi.useRealTimers();
  }
});

it.each([
  { plan: 0, utilization: null, barValue: '0', label: '+8h' },
  { plan: 5, utilization: 1.6, barValue: '100', label: '+3h' },
])(
  'shows workload when planned time is $plan hours',
  ({ plan, utilization, barValue, label }) => {
    render(
      <SprintCapacityView
        capacity={{
          plan,
          utilization,
          fact: 8,
          delta: 8 - plan,
          units: TimeUnit.HOURS,
        }}
      />,
    );
    expect(screen.getByText(`${plan}h`)).toBeVisible();
    expect(screen.getByText('8h')).toBeVisible();
    expect(screen.getByText(label)).toBeVisible();
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      barValue,
    );
    if (utilization) expect(screen.getByText('160%')).toBeVisible();
  },
);

it.each([
  [-1, 'info'],
  [0, 'success'],
  [1, 'error'],
])('colors capacity delta %s as %s', (delta, color) => {
  expect(getDeltaColor(delta)).toBe(color);
});
