import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import { CreateRoleForm } from '@/entities/role/ui';
import type { CreateRoleRequest } from '@/entities/role/types';
import { useCreateRoleMutation } from '@/entities/role/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
};

const defaultRequest: CreateRoleRequest = {
  name: '',
  hoursPerDay: 8,
  adjustmentHoursPerSprint: 0,
};

export const CreateRoleModal: FC<Props> = ({ modal, setModal }) => {
  const [request, setRequest] = useState<CreateRoleRequest>(defaultRequest);
  const createRoleMutation = useCreateRoleMutation({
    onSuccess: () => setModal(false),
  });

  useEffect(() => {
    if (modal) {
      setRequest(defaultRequest);
    }
  }, [modal]);

  const onCreate = () => createRoleMutation.mutate({ request });

  return (
    <BaseModal
      title={'Create role'}
      modal={modal}
      setModal={setModal}
      onConfirm={onCreate}
      confirmLoading={createRoleMutation.isPending}
    >
      <CreateRoleForm request={request} setRequest={setRequest} />
    </BaseModal>
  );
};
