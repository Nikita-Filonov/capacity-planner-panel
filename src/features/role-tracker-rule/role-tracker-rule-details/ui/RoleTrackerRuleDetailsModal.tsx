import { BaseModal } from '@/shared/ui/modal';
import type { FC } from 'react';
import type { RoleTrackerRule } from '@/entities/role-tracker-rule/types';
import { RoleTrackerRuleDetailsView } from '@/entities/role-tracker-rule/ui';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  roleTrackerRule: RoleTrackerRule;
};

export const RoleTrackerRuleDetailsModal: FC<Props> = (props) => {
  const { modal, setModal, roleTrackerRule } = props;

  return (
    <BaseModal
      title={'Role tracker rule details'}
      modal={modal}
      setModal={setModal}
    >
      <RoleTrackerRuleDetailsView roleTrackerRule={roleTrackerRule} />
    </BaseModal>
  );
};
