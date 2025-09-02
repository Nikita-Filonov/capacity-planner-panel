import { FC } from 'react';
import { ActionModal } from '@/shared/ui/modal';
import { getUserVacationFullTitle } from '@/entities/user-vacation/libs';
import type { UserVacation } from '@/entities/user-vacation/types';
import { useDeleteUserVacationMutation } from '@/entities/user-vacation/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  userVacation: UserVacation;
};

export const DeleteUserVacationModal: FC<Props> = (props) => {
  const { modal, setModal, userVacation } = props;
  const deleteUserVacationMutation = useDeleteUserVacationMutation({
    onSuccess: () => setModal(false),
  });

  const onDelete = () => {
    deleteUserVacationMutation.mutate({ id: userVacation.id });
  };

  return (
    <ActionModal
      title={`Delete vacation "${getUserVacationFullTitle(userVacation)}"?`}
      modal={modal}
      setModal={setModal}
      onConfirm={onDelete}
      confirmLoading={deleteUserVacationMutation.isPending}
    />
  );
};
