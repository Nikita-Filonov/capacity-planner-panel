import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import type { Sprint, UpdateSprintRequest } from '@/entities/sprint/types';
import { UpdateSprintForm } from '@/entities/sprint/ui';
import { useUpdateSprintMutation } from '@/entities/sprint/api';
import { useValidationErrorsStore } from '@/shared/libs/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  sprint: Sprint;
};

export const UpdateSprintModal: FC<Props> = ({ modal, setModal, sprint }) => {
  const [request, setRequest] = useState<UpdateSprintRequest>({
    name: '',
    endDate: '',
    startDate: '',
  });

  const validationErrorsStore = useValidationErrorsStore();
  const updateSprintMutation = useUpdateSprintMutation({
    onError: validationErrorsStore.setFromError,
    onMutate: validationErrorsStore.clearAll,
    onSuccess: () => setModal(false),
  });

  useEffect(() => {
    if (modal) {
      setRequest({
        name: sprint.name,
        endDate: sprint.endDate,
        startDate: sprint.startDate,
      });
    }
  }, [modal, sprint]);

  const onUpdate = () => {
    updateSprintMutation.mutate({ id: sprint.id, request });
  };

  return (
    <BaseModal
      title={'Update sprint'}
      modal={modal}
      onClose={validationErrorsStore.clearAll}
      setModal={setModal}
      onConfirm={onUpdate}
      confirmLoading={updateSprintMutation.isPending}
    >
      <UpdateSprintForm
        request={request}
        setRequest={setRequest}
        validationErrorsStore={validationErrorsStore}
      />
    </BaseModal>
  );
};
