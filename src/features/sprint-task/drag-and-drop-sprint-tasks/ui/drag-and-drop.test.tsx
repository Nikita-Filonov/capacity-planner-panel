import type { DragEndEvent } from '@dnd-kit/core';
import { act, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { DragAndDropSprintTasksProvider } from '@/features/sprint-task/drag-and-drop-sprint-tasks/ui';
import { SprintTasksList } from '@/entities/sprint-task/ui';
import { maya } from '@/test/fixtures/demo';
import { installApi, renderPage } from '@/test/fixtures/render';

const captured = vi.hoisted(() => ({
  onDragEnd: undefined as ((event: DragEndEvent) => void) | undefined,
  fromRoleId: undefined as number | undefined,
  useDroppable: vi.fn(),
}));

vi.mock('@dnd-kit/core', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@dnd-kit/core')>();
  return {
    ...actual,
    DndContext: ({
      children,
      onDragEnd,
    }: Parameters<typeof actual.DndContext>[0]) => {
      captured.onDragEnd = onDragEnd;
      return children;
    },
    useDndContext: () => ({
      ...actual.useDndContext(),
      active:
        captured.fromRoleId === undefined
          ? null
          : { data: { current: { fromRoleId: captured.fromRoleId } } },
    }),
    useDroppable: (options: Parameters<typeof actual.useDroppable>[0]) => {
      captured.useDroppable(options);
      return actual.useDroppable(options);
    },
  };
});

it('disables a different role’s drop zone even when its task list is empty', () => {
  const noop = vi.fn();
  const list = () => (
    <SprintTasksList
      user={maya}
      sprintTasks={[]}
      onOpenSprintTask={noop}
      onEditSprintTask={noop}
      onCreateSprintTask={noop}
      onCloneSprintTasks={noop}
      onDeleteSprintTask={noop}
    />
  );
  const id = String(maya.id);
  const { rerender } = render(list());
  expect(screen.getByText('No sprint tasks')).toBeVisible();
  expect(captured.useDroppable).toHaveBeenLastCalledWith({
    id,
    disabled: false,
  });

  try {
    captured.fromRoleId = maya.role.id + 1;
    rerender(list());
    expect(captured.useDroppable).toHaveBeenLastCalledWith({
      id,
      disabled: true,
    });

    captured.fromRoleId = maya.role.id;
    rerender(list());
    expect(captured.useDroppable).toHaveBeenLastCalledWith({
      id,
      disabled: false,
    });
  } finally {
    captured.fromRoleId = undefined;
  }
});

const dropped = (
  fromUserId: number,
  toUserId: number | null,
  taskId = 1,
): DragEndEvent => ({
  active: {
    id: taskId,
    data: { current: { fromUserId } },
    rect: { current: { initial: null, translated: null } },
  },
  over:
    toUserId === null
      ? null
      : {
          id: toUserId,
          rect: { width: 1, height: 1, top: 0, left: 0, bottom: 1, right: 1 },
          disabled: false,
          data: { current: {} },
        },
  collisions: null,
  delta: { x: 0, y: 0 },
  activatorEvent: new Event('pointerdown'),
});

it('ignores invalid or unchanged drops and moves a valid task to its new assignee', async () => {
  const api = await installApi();
  renderPage('/', '/', <DragAndDropSprintTasksProvider sprintId={1} />);
  for (const event of [
    dropped(1, null),
    dropped(1, 1),
    dropped(0, 2),
    dropped(1, 2, 0),
    dropped(1, 0),
  ]) {
    await act(async () => captured.onDragEnd?.(event));
  }
  expect(api.requests.some((request) => request.method === 'PATCH')).toBe(
    false,
  );

  await act(async () => captured.onDragEnd?.(dropped(1, 2)));
  expect(api.requests.filter((request) => request.method === 'PATCH')).toEqual([
    {
      method: 'PATCH',
      pathname: '/api/v1/sprint-tasks/1',
      search: '',
      payload: { userId: 2 },
    },
  ]);
});
