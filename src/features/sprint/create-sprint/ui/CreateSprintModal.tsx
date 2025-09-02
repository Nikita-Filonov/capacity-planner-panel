import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import { CreateSprintForm } from '@/entities/sprint/ui';
import type { CreateSprintRequest } from '@/entities/sprint/types';
import dayjs from 'dayjs';
import { toApiDate } from '@/shared/libs/api';
import { useGetUsersQuery } from '@/entities/user/api';
import { useCreateSprintMutation } from '@/entities/sprint/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  projectId: number;
};

const buildDefaultRequest = ({
  projectId,
}: {
  projectId: number;
}): CreateSprintRequest => ({
  name: 'New sprint',
  users: [],
  endDate: toApiDate(dayjs().add(14, 'days')) || '',
  startDate: toApiDate(dayjs()) || '',
  projectId,
});

export const CreateSprintModal: FC<Props> = (props) => {
  const { modal, setModal, projectId } = props;
  const [request, setRequest] = useState<CreateSprintRequest>(
    buildDefaultRequest({ projectId }),
  );

  const getUsersQuery = useGetUsersQuery({ enabled: modal });
  const createSprintMutation = useCreateSprintMutation({
    onSuccess: () => setModal(false),
  });

  const users = getUsersQuery?.data?.users ?? [];

  useEffect(() => {
    if (modal) {
      setRequest(buildDefaultRequest({ projectId }));
    }
  }, [modal, projectId]);

  const onCreate = () => createSprintMutation.mutate({ request });

  return (
    <BaseModal
      title={'Create sprint'}
      modal={modal}
      loading={getUsersQuery.isPending}
      setModal={setModal}
      onConfirm={onCreate}
      confirmLoading={createSprintMutation.isPending}
    >
      <CreateSprintForm
        users={users}
        request={request}
        setRequest={setRequest}
      />
    </BaseModal>
  );
};
