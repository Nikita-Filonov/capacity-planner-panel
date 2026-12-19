import type { DragEndEvent } from '@dnd-kit/core';
import { act } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { DragAndDropSprintTasksProvider } from '@/features/sprint-task/drag-and-drop-sprint-tasks/ui';
import { installApi, renderPage } from '@/test/fixtures/render';

const captured = vi.hoisted(() => ({
  onDragEnd: undefined as ((event: DragEndEvent) => void) | undefined,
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
  };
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
