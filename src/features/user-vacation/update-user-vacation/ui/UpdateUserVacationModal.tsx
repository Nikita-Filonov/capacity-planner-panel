import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import type {
  UpdateUserVacationRequest,
  UserVacation,
} from '@/entities/user-vacation/types';
import { UserVacationReason } from '@/entities/user-vacation/types';
import { CreateUserVacationForm } from '@/entities/user-vacation/ui';
import { useUpdateUserVacationMutation } from '@/entities/user-vacation/api';
import { useValidationErrorsStore } from '@/shared/libs/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  userVacation: UserVacation;
};

export const UpdateUserVacationModal: FC<Props> = (props) => {
  const { modal, setModal, userVacation } = props;
  const [request, setRequest] = useState<UpdateUserVacationRequest>({
    reason: UserVacationReason.OTHER,
    endDate: '',
    startDate: '',
  });

  const validationErrorsStore = useValidationErrorsStore();
  const updateUserVacationMutation = useUpdateUserVacationMutation({
    onError: validationErrorsStore.setFromError,
    onMutate: validationErrorsStore.clearAll,
    onSuccess: () => setModal(false),
  });

  useEffect(() => {
    if (modal) {
      setRequest({
        reason: userVacation.reason,
        endDate: userVacation.endDate,
        startDate: userVacation.startDate,
      });
    }
  }, [modal, userVacation]);

  const onUpdate = () => {
    updateUserVacationMutation.mutate({ id: userVacation.id, request });
  };

  return (
    <BaseModal
      title={'Update user vacation'}
      modal={modal}
      onClose={validationErrorsStore.clearAll}
      setModal={setModal}
      onConfirm={onUpdate}
      confirmLoading={updateUserVacationMutation.isPending}
    >
      <CreateUserVacationForm
        request={request}
        setRequest={setRequest}
        validationErrorsStore={validationErrorsStore}
      />
    </BaseModal>
  );
};
