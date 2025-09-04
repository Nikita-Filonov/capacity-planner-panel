import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import { TrackerFieldType } from '@/shared/constants';
import { CreateRoleTrackerRuleForm } from '@/entities/role-tracker-rule/ui';
import { useUpdateRoleTrackerRuleMutation } from '@/entities/role-tracker-rule/api';
import {
  type RoleTrackerRule,
  type UpdateRoleTrackerRuleRequest,
} from '@/entities/role-tracker-rule/types';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  roleTrackerRule: RoleTrackerRule;
};

export const UpdateRoleTrackerRuleModal: FC<Props> = (props) => {
  const { modal, setModal, roleTrackerRule } = props;
  const [request, setRequest] = useState<UpdateRoleTrackerRuleRequest>({
    trackerFieldId: '',
    trackerFieldType: TrackerFieldType.ASSIGNEE,
    trackerProjectId: '',
    trackerProjectKey: '',
    trackerIssueTypeId: '',
    trackerIssueTypeKey: '',
  });
  const updateRoleTrackerRuleMutation = useUpdateRoleTrackerRuleMutation({
    onSuccess: () => setModal(false),
  });

  useEffect(() => {
    if (modal) {
      setRequest({
        trackerFieldId: roleTrackerRule.trackerFieldId,
        trackerFieldType: roleTrackerRule.trackerFieldType,
        trackerProjectId: roleTrackerRule.trackerProjectId,
        trackerProjectKey: roleTrackerRule.trackerProjectKey,
        trackerIssueTypeId: roleTrackerRule.trackerIssueTypeId,
        trackerIssueTypeKey: roleTrackerRule.trackerIssueTypeKey,
      });
    }
  }, [modal, roleTrackerRule]);

  const onUpdate = () => {
    updateRoleTrackerRuleMutation.mutate({ id: roleTrackerRule.id, request });
  };

  return (
    <BaseModal
      title={'Update role tracker rule'}
      loading={updateRoleTrackerRuleMutation.isPending}
      modal={modal}
      setModal={setModal}
      onConfirm={onUpdate}
    >
      <CreateRoleTrackerRuleForm request={request} setRequest={setRequest} />
    </BaseModal>
  );
};
