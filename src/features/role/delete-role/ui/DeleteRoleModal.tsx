import { FC } from 'react';
import type { Role } from '@/entities/role/types';
import { useDeleteRoleMutation } from '@/entities/role/api';
import { ActionModal } from '@/shared/ui/modal';

type Props = {
  role: Role;
  modal: boolean;
  setModal: (modal: boolean) => void;
};

export const DeleteRoleModal: FC<Props> = (props) => {
  const { role, modal, setModal } = props;
  const deleteRoleMutation = useDeleteRoleMutation({
    onSuccess: () => setModal(false),
  });

  const onDelete = () => deleteRoleMutation.mutate({ id: role.id });

  return (
    <ActionModal
      title={`Delete role "${role.name}"?`}
      modal={modal}
      setModal={setModal}
      onConfirm={onDelete}
      confirmLoading={deleteRoleMutation.isPending}
    />
  );
};
