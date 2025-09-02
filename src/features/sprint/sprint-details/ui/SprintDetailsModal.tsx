import { BaseModal } from '@/shared/ui/modal';
import type { FC } from 'react';
import type { Sprint } from '@/entities/sprint/types';
import { SprintDetailsView } from '@/entities/sprint/ui/';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  sprint: Sprint;
};

export const SprintDetailsModal: FC<Props> = (props) => {
  const { modal, setModal, sprint } = props;

  return (
    <BaseModal title={'Sprint details'} modal={modal} setModal={setModal}>
      <SprintDetailsView sprint={sprint} />
    </BaseModal>
  );
};
