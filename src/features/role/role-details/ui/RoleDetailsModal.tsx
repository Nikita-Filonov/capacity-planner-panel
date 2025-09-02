import { BaseModal } from '@/shared/ui/modal';
import type { FC } from 'react';
import type { Role } from '@/entities/role/types';
import { RoleDetailsView } from '@/entities/role/ui';

type Props = {
  role: Role;
  modal: boolean;
  setModal: (modal: boolean) => void;
};

export const RoleDetailsModal: FC<Props> = (props) => {
  const { role, modal, setModal } = props;

  return (
    <BaseModal title={'Role details'} modal={modal} setModal={setModal}>
      <RoleDetailsView role={role} />
    </BaseModal>
  );
};
