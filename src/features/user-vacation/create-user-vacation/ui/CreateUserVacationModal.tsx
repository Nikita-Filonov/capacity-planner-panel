import dayjs from 'dayjs';
import { BaseModal } from '@/shared/ui/modal';
import { toApiDate, useValidationErrorsStore } from '@/shared/libs/api';
import { type FC, useEffect, useState } from 'react';
import { CreateUserVacationForm } from '@/entities/user-vacation/ui';
import type { CreateUserVacationRequest } from '@/entities/user-vacation/types';
import { UserVacationReason } from '@/entities/user-vacation/types';
import { useCreateUserVacationMutation } from '@/entities/user-vacation/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  userId: number;
};

const buildDefaultRequest = ({
  userId,
}: {
  userId: number;
}): CreateUserVacationRequest => ({
  userId,
  reason: UserVacationReason.OTHER,
  endDate: toApiDate(dayjs().add(14, 'days')) || '',
  startDate: toApiDate(dayjs()) || '',
});

export const CreateUserVacationModal: FC<Props> = (props) => {
  const { modal, setModal, userId } = props;
  const [request, setRequest] = useState<CreateUserVacationRequest>(
    buildDefaultRequest({ userId }),
  );

  const validationErrorsStore = useValidationErrorsStore();
  const createUserVacationMutation = useCreateUserVacationMutation({
    onError: validationErrorsStore.setFromError,
    onMutate: validationErrorsStore.clearAll,
    onSuccess: () => setModal(false),
  });

  useEffect(() => {
    if (modal) {
      setRequest(buildDefaultRequest({ userId }));
    }
  }, [modal, userId]);

  const onCreate = async () => createUserVacationMutation.mutate({ request });

  return (
    <BaseModal
      title={'Create user vacation'}
      modal={modal}
      onClose={validationErrorsStore.clearAll}
      setModal={setModal}
      onConfirm={onCreate}
      confirmLoading={createUserVacationMutation.isPending}
    >
      <CreateUserVacationForm
        request={request}
        setRequest={setRequest}
        validationErrorsStore={validationErrorsStore}
      />
    </BaseModal>
  );
};
