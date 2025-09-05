import { FC, PropsWithChildren } from 'react';
import {
  closestCenter,
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useUpdateSprintTaskMutation } from '@/entities/sprint-task/api';
import type { SprintId } from '@/entities/sprint/types';

type Props = {
  sprintId: SprintId;
} & PropsWithChildren;

export const DragAndDropSprintTasksProvider: FC<Props> = ({
  sprintId,
  children,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const updateTask = useUpdateSprintTaskMutation();

  const onDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = Number(active.id);
    const fromUserId = Number(active.data.current?.fromUserId);
    const toUserId = Number(over.id);

    if (!taskId || !fromUserId || !toUserId || fromUserId === toUserId) return;

    await updateTask.mutateAsync({
      id: taskId,
      sprintId,
      request: { userId: toUserId },
    });
  };

  return (
    <DndContext
      sensors={sensors}
      onDragEnd={onDragEnd}
      collisionDetection={closestCenter}
    >
      {children}
    </DndContext>
  );
};
