import { BaseModal } from '@/shared/ui/modal';
import type { FC } from 'react';
import type { RoleTrackerRuleId } from '@/entities/role-tracker-rule/types';
import { RoleTrackerRuleDetailsView } from '@/entities/role-tracker-rule/ui';
import { useGetRoleTrackerRuleQuery } from '@/entities/role-tracker-rule/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  roleTrackerRuleId: RoleTrackerRuleId;
};

export const RoleTrackerRuleDetailsModal: FC<Props> = (props) => {
  const { modal, setModal, roleTrackerRuleId } = props;

  const getRoleTrackerRuleQuery = useGetRoleTrackerRuleQuery(
    roleTrackerRuleId,
    { enabled: modal },
  );
  const roleTrackerRule = getRoleTrackerRuleQuery?.data?.rule;

  return (
    <BaseModal
      title={'Role tracker rule details'}
      modal={modal}
      setModal={setModal}
    >
      {roleTrackerRule && (
        <RoleTrackerRuleDetailsView roleTrackerRule={roleTrackerRule} />
      )}
    </BaseModal>
  );
};
