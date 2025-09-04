import type { FC } from 'react';
import { ActionModal } from '@/shared/ui/modal';
import type { SprintId } from '@/entities/sprint/types';
import type { ProjectId } from '@/entities/project/types';
import { usePushSprintTasksToTrackerMutation } from '@/entities/sprint-task/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  sprintId: SprintId;
  projectId: ProjectId;
};

export const PushSprintTasksModal: FC<Props> = (props) => {
  const { modal, setModal, sprintId, projectId } = props;
  const pushSprintTasksToTrackerMutation = usePushSprintTasksToTrackerMutation({
    onSuccess: () => setModal(false),
  });

  const onPush = () => {
    pushSprintTasksToTrackerMutation.mutate({
      request: { sprintId, projectId },
    });
  };

  return (
    <ActionModal
      title={'Push sprint tasks to tracker?'}
      modal={modal}
      setModal={setModal}
      onConfirm={onPush}
      confirmLoading={pushSprintTasksToTrackerMutation.isPending}
    />
  );
};
