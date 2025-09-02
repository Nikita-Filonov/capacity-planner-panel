import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import { CreateRoleTrackerRuleForm } from '@/entities/role-tracker-rule/ui';
import type { CreateRoleTrackerRuleRequest } from '@/entities/role-tracker-rule/types';
import { TrackerFieldType } from '@/entities/role-tracker-rule/types';
import { useCreateRoleTrackerRuleMutation } from '@/entities/role-tracker-rule/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  roleId: number;
};

const buildDefaultRequest = ({
  roleId,
}: {
  roleId: number;
}): CreateRoleTrackerRuleRequest => ({
  roleId,
  trackerFieldId: '',
  trackerFieldType: TrackerFieldType.ASSIGNEE,
  trackerProjectId: '',
  trackerProjectKey: '',
  trackerIssueTypeId: '',
  trackerIssueTypeKey: '',
});

export const CreateRoleTrackerRuleModal: FC<Props> = (props) => {
  const { modal, setModal, roleId } = props;
  const [request, setRequest] = useState<CreateRoleTrackerRuleRequest>(
    buildDefaultRequest({ roleId }),
  );
  const createRoleTrackerRuleMutation = useCreateRoleTrackerRuleMutation({
    onSuccess: () => setModal(false),
  });

  useEffect(() => {
    if (modal) {
      setRequest(buildDefaultRequest({ roleId }));
    }
  }, [modal, roleId]);

  const onCreate = () => createRoleTrackerRuleMutation.mutate({ request });

  return (
    <BaseModal
      title={'Create role tracker rule'}
      modal={modal}
      setModal={setModal}
      onConfirm={onCreate}
      confirmLoading={createRoleTrackerRuleMutation.isPending}
    >
      <CreateRoleTrackerRuleForm request={request} setRequest={setRequest} />
    </BaseModal>
  );
};
