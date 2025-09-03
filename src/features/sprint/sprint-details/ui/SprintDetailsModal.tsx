import { BaseModal } from '@/shared/ui/modal';
import type { FC } from 'react';
import type { SprintId } from '@/entities/sprint/types';
import { SprintDetailsView } from '@/entities/sprint/ui/';
import { useGetSprintQuery } from '@/entities/sprint/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  sprintId: SprintId;
};

export const SprintDetailsModal: FC<Props> = (props) => {
  const { modal, setModal, sprintId } = props;

  const getSprintQuery = useGetSprintQuery(sprintId, { enabled: modal });
  const sprint = getSprintQuery?.data?.sprint;

  return (
    <BaseModal
      title={'Sprint details'}
      modal={modal}
      loading={getSprintQuery.isPending}
      setModal={setModal}
    >
      {sprint && <SprintDetailsView sprint={sprint} />}
    </BaseModal>
  );
};
