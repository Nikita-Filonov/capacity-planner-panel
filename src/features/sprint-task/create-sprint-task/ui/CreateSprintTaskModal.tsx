import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import { CreateSprintTaskForm } from '@/entities/sprint-task/ui';
import type { CreateSprintTaskRequest } from '@/entities/sprint-task/types';
import { useCreateSprintTaskMutation } from '@/entities/sprint-task/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  userId: number;
  sprintId: number;
};

const buildDefaultRequest = ({
  userId,
  sprintId,
}: {
  userId: number;
  sprintId: number;
}): CreateSprintTaskRequest => ({
  key: '',
  userId,
  estimate: 0,
  sprintId,
  important: false,
});

export const CreateSprintTaskModal: FC<Props> = (props) => {
  const { modal, setModal, userId, sprintId } = props;
  const [request, setRequest] = useState<CreateSprintTaskRequest>(
    buildDefaultRequest({ userId, sprintId }),
  );
  const createSprintTaskMutation = useCreateSprintTaskMutation({
    onSuccess: () => setModal(false),
  });

  useEffect(() => {
    if (modal) {
      setRequest(buildDefaultRequest({ userId, sprintId }));
    }
  }, [modal, userId, sprintId]);

  const onCreate = () => createSprintTaskMutation.mutate({ request });

  return (
    <BaseModal
      title={'Create sprint task'}
      modal={modal}
      setModal={setModal}
      onConfirm={onCreate}
      confirmLoading={createSprintTaskMutation.isPending}
    >
      <CreateSprintTaskForm request={request} setRequest={setRequest} />
    </BaseModal>
  );
};
