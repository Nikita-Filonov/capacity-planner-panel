import { BaseModal } from '@/shared/ui/modal';
import type { FC } from 'react';
import type { UserVacation } from '@/entities/user-vacation/types';
import { UserVacationDetailsView } from '@/entities/user-vacation/ui';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  userVacation: UserVacation;
};

export const UserVacationDetailsModal: FC<Props> = (props) => {
  const { modal, setModal, userVacation } = props;

  return (
    <BaseModal
      title={'User vacation details'}
      modal={modal}
      setModal={setModal}
    >
      <UserVacationDetailsView userVacation={userVacation} />
    </BaseModal>
  );
};
