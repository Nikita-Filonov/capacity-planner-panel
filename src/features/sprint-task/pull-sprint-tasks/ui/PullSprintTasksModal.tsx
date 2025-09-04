import type { FC } from 'react';
import { ActionModal } from '@/shared/ui/modal';
import type { SprintId } from '@/entities/sprint/types';
import type { ProjectId } from '@/entities/project/types';
import { usePullSprintTasksFromTrackerMutation } from '@/entities/sprint-task/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  sprintId: SprintId;
  projectId: ProjectId;
};

export const PullSprintTasksModal: FC<Props> = (props) => {
  const { modal, setModal, sprintId, projectId } = props;
  const pullSprintTasksFromTrackerMutation =
    usePullSprintTasksFromTrackerMutation({ onSuccess: () => setModal(false) });

  const onPull = () => {
    pullSprintTasksFromTrackerMutation.mutate({
      request: { sprintId, projectId },
    });
  };

  return (
    <ActionModal
      title={'Pull sprint tasks from tracker?'}
      modal={modal}
      setModal={setModal}
      onConfirm={onPull}
      confirmLoading={pullSprintTasksFromTrackerMutation.isPending}
    />
  );
};
