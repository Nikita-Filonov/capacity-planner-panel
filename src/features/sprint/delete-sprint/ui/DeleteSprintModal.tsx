import { FC } from 'react';
import type { Sprint } from '@/entities/sprint/types';
import { ActionModal } from '@/shared/ui/modal';
import { useDeleteSprintMutation } from '@/entities/sprint/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  sprint: Sprint;
};

export const DeleteSprintModal: FC<Props> = (props) => {
  const { modal, setModal, sprint } = props;
  const deleteSprintMutation = useDeleteSprintMutation({
    onSuccess: () => setModal(false),
  });

  const onDelete = () => deleteSprintMutation.mutate({ id: sprint.id });

  return (
    <ActionModal
      title={`Delete sprint "${sprint.name}"?`}
      modal={modal}
      setModal={setModal}
      onConfirm={onDelete}
      confirmLoading={deleteSprintMutation.isPending}
    />
  );
};
