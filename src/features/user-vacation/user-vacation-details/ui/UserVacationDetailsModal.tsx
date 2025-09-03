import { BaseModal } from '@/shared/ui/modal';
import type { FC } from 'react';
import type { UserVacationId } from '@/entities/user-vacation/types';
import { UserVacationDetailsView } from '@/entities/user-vacation/ui';
import { useGetUserVacationQuery } from '@/entities/user-vacation/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  userVacationId: UserVacationId;
};

export const UserVacationDetailsModal: FC<Props> = (props) => {
  const { modal, setModal, userVacationId } = props;

  const getUserVacationQuery = useGetUserVacationQuery(userVacationId, {
    enabled: modal,
  });
  const userVacation = getUserVacationQuery?.data?.vacation;

  return (
    <BaseModal
      title={'User vacation details'}
      modal={modal}
      setModal={setModal}
    >
      {userVacation && <UserVacationDetailsView userVacation={userVacation} />}
    </BaseModal>
  );
};
