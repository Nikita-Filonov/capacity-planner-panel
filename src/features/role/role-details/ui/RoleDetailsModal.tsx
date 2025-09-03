import { BaseModal } from '@/shared/ui/modal';
import type { FC } from 'react';
import type { RoleId } from '@/entities/role/types';
import { RoleDetailsView } from '@/entities/role/ui';
import { useGetRoleQuery } from '@/entities/role/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  roleId: RoleId;
};

export const RoleDetailsModal: FC<Props> = (props) => {
  const { roleId, modal, setModal } = props;

  const getRoleQuery = useGetRoleQuery(roleId, { enabled: modal });
  const role = getRoleQuery?.data?.role;

  return (
    <BaseModal
      title={'Role details'}
      modal={modal}
      loading={getRoleQuery.isPending}
      setModal={setModal}
    >
      {role && <RoleDetailsView role={role} />}
    </BaseModal>
  );
};
