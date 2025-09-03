import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import { useUpdateRoleMutation } from '@/entities/role/api';
import type { SimpleRole, UpdateRoleRequest } from '@/entities/role/types';
import { CreateRoleForm } from '@/entities/role/ui';

type Props = {
  role: SimpleRole;
  modal: boolean;
  setModal: (modal: boolean) => void;
};

export const UpdateRoleModal: FC<Props> = ({ role, modal, setModal }) => {
  const [request, setRequest] = useState<UpdateRoleRequest>({
    name: '',
    hoursPerDay: 8,
    adjustmentHoursPerSprint: 0,
  });
  const updateRoleMutation = useUpdateRoleMutation({
    onSuccess: () => setModal(false),
  });

  useEffect(() => {
    if (modal) {
      setRequest({
        name: role.name,
        hoursPerDay: role.hoursPerDay,
        adjustmentHoursPerSprint: role.adjustmentHoursPerSprint,
      });
    }
  }, [modal, role]);

  const onUpdate = () => updateRoleMutation.mutate({ id: role.id, request });

  return (
    <BaseModal
      title={'Update role'}
      loading={updateRoleMutation.isPending}
      modal={modal}
      setModal={setModal}
      onConfirm={onUpdate}
    >
      <CreateRoleForm request={request} setRequest={setRequest} />
    </BaseModal>
  );
};
