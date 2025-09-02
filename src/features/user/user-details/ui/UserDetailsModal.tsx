import { BaseModal } from '@/shared/ui/modal';
import type { FC } from 'react';
import type { FullUser } from '@/entities/user/types';
import { UserDetailsView } from '@/entities/user/ui';

type Props = {
  user: FullUser;
  modal: boolean;
  setModal: (modal: boolean) => void;
};

export const UserDetailsModal: FC<Props> = (props) => {
  const { user, modal, setModal } = props;

  return (
    <BaseModal title={'User details'} modal={modal} setModal={setModal}>
      <UserDetailsView user={user} />
    </BaseModal>
  );
};
