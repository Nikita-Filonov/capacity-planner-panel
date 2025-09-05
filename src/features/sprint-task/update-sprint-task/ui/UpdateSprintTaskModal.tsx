import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import type {
  SprintTask,
  UpdateSprintTaskRequest,
} from '@/entities/sprint-task/types';
import { CreateSprintTaskForm } from '@/entities/sprint-task/ui';
import { useUpdateSprintTaskMutation } from '@/entities/sprint-task/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  sprintTask: SprintTask;
};

export const UpdateSprintTaskModal: FC<Props> = (props) => {
  const { modal, setModal, sprintTask } = props;
  const [request, setRequest] = useState<UpdateSprintTaskRequest>({
    key: '',
    estimate: 0,
    important: false,
  });
  const updateSprintTaskMutation = useUpdateSprintTaskMutation({
    onSuccess: () => setModal(false),
  });

  useEffect(() => {
    if (modal) {
      setRequest({
        key: sprintTask.key,
        estimate: sprintTask.estimate,
        important: sprintTask.important,
      });
    }
  }, [modal, sprintTask]);

  const onUpdate = () => {
    updateSprintTaskMutation.mutate({
      id: sprintTask.id,
      request,
      sprintId: sprintTask.sprintId,
    });
  };

  return (
    <BaseModal
      title={'Update sprint task'}
      modal={modal}
      setModal={setModal}
      onConfirm={onUpdate}
      confirmLoading={updateSprintTaskMutation.isPending}
    >
      <CreateSprintTaskForm request={request} setRequest={setRequest} />
    </BaseModal>
  );
};
