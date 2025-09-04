import type { FC } from 'react';
import { ActionModal } from '@/shared/ui/modal';
import { useImportSprintTasksFromTrackerForSprintMutation } from '@/entities/sprint-task/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  sprintId: number;
  projectId: number;
};

export const ImportSprintTasksForSprintModal: FC<Props> = (props) => {
  const { modal, setModal, sprintId, projectId } = props;
  const importSprintTasksMutation =
    useImportSprintTasksFromTrackerForSprintMutation({
      onSuccess: () => setModal(false),
    });

  const onImport = () => {
    importSprintTasksMutation.mutate({
      request: { sprintId, projectId },
    });
  };

  return (
    <ActionModal
      title={'Import sprint tasks from tracker?'}
      modal={modal}
      setModal={setModal}
      onConfirm={onImport}
      confirmLoading={importSprintTasksMutation.isPending}
    />
  );
};
