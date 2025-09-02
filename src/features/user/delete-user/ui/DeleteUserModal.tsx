import { FC } from 'react';
import { ActionModal } from '@/shared/ui/modal';
import type { SimpleUser } from '@/entities/user/types';
import { useDeleteUserMutation } from '@/entities/user/api';

type Props = {
  user: SimpleUser;
  modal: boolean;
  setModal: (modal: boolean) => void;
};

export const DeleteUserModal: FC<Props> = (props) => {
  const { user, modal, setModal } = props;
  const deleteUserMutation = useDeleteUserMutation({
    onSuccess: () => setModal(false),
  });

  const onDelete = () => deleteUserMutation.mutate({ id: user.id });

  return (
    <ActionModal
      title={`Delete user "${user.username}"?`}
      modal={modal}
      setModal={setModal}
      onConfirm={onDelete}
      confirmLoading={deleteUserMutation.isPending}
    />
  );
};
