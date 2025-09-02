import { FC } from 'react';
import { ActionModal } from '@/shared/ui/modal';
import type { SprintTask } from '@/entities/sprint-task/types';
import { useDeleteSprintTaskMutation } from '@/entities/sprint-task/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  sprintTask: SprintTask;
};

export const DeleteSprintTaskModal: FC<Props> = (props) => {
  const { modal, setModal, sprintTask } = props;
  const deleteSprintTaskMutation = useDeleteSprintTaskMutation({
    onSuccess: () => setModal(false),
  });

  const onDelete = () => {
    deleteSprintTaskMutation.mutate({
      id: sprintTask.id,
      sprintId: sprintTask.sprintId,
    });
  };

  return (
    <ActionModal
      title={`Delete sprint task "${sprintTask.key}"?`}
      modal={modal}
      setModal={setModal}
      onConfirm={onDelete}
      confirmLoading={deleteSprintTaskMutation.isPending}
    />
  );
};
