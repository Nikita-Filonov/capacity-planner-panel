import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import type { SetSprintUsersRequest, Sprint } from '@/entities/sprint/types';
import { SetSprintUsersForm } from '@/entities/sprint/ui';
import { useGetUsersQuery } from '@/entities/user/api';
import { useSetSprintUsersMutation } from '@/entities/sprint/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  sprint: Sprint;
};

export const SetSprintUsersModal: FC<Props> = ({ modal, setModal, sprint }) => {
  const getUsersQuery = useGetUsersQuery({ enabled: modal });
  const setSprintUsersMutation = useSetSprintUsersMutation({
    onSuccess: () => setModal(false),
  });

  const [request, setRequest] = useState<SetSprintUsersRequest>({
    users: sprint.users.map((user) => user.id),
  });

  const users = getUsersQuery?.data?.users ?? [];

  useEffect(() => {
    if (modal) {
      setRequest({ users: sprint.users.map((user) => user.id) });
    }
  }, [modal, sprint.users]);

  const setUsers = () => {
    setSprintUsersMutation.mutate({ id: sprint.id, request });
  };

  return (
    <BaseModal
      title={'Set sprint users'}
      modal={modal}
      loading={getUsersQuery.isFetching || getUsersQuery.isPending}
      setModal={setModal}
      onConfirm={setUsers}
      confirmLoading={setSprintUsersMutation.isPending}
    >
      <SetSprintUsersForm
        users={users}
        request={request}
        setRequest={setRequest}
      />
    </BaseModal>
  );
};
