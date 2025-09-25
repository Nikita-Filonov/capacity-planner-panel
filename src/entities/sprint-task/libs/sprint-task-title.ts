import type { SprintTask } from '@/entities/sprint-task/types';

export const getSprintTaskTitle = (sprintTask: SprintTask): string => {
  return [sprintTask.key, sprintTask.name].filter(Boolean).join(' · ');
};
