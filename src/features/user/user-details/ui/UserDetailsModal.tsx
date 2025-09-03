import { BaseModal } from '@/shared/ui/modal';
import type { FC } from 'react';
import type { UserId } from '@/entities/user/types';
import { UserDetailsView } from '@/entities/user/ui';
import { useGetUserQuery } from '@/entities/user/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  userId: UserId;
};

export const UserDetailsModal: FC<Props> = (props) => {
  const { userId, modal, setModal } = props;

  const getUserQuery = useGetUserQuery(userId, { enabled: modal });
  const user = getUserQuery?.data?.user;

  return (
    <BaseModal
      title={'User details'}
      modal={modal}
      loading={getUserQuery.isPending}
      setModal={setModal}
    >
      {user && <UserDetailsView user={user} />}
    </BaseModal>
  );
};
