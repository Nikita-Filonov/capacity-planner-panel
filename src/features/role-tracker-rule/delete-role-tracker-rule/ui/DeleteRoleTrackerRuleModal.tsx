import { FC } from 'react';
import { ActionModal } from '@/shared/ui/modal';
import { getRoleTrackerRuleTitle } from '@/entities/role-tracker-rule/libs';
import type { RoleTrackerRule } from '@/entities/role-tracker-rule/types';
import { useDeleteRoleTrackerRuleMutation } from '@/entities/role-tracker-rule/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  roleTrackerRule: RoleTrackerRule;
};

export const DeleteRoleTrackerRuleModal: FC<Props> = (props) => {
  const { modal, setModal, roleTrackerRule } = props;
  const deleteRoleTrackerRuleMutation = useDeleteRoleTrackerRuleMutation({
    onSuccess: () => setModal(false),
  });

  const onDelete = () => {
    deleteRoleTrackerRuleMutation.mutate({ id: roleTrackerRule.id });
  };

  return (
    <ActionModal
      title={`Delete role tracker rule "${getRoleTrackerRuleTitle(roleTrackerRule)}"?`}
      modal={modal}
      setModal={setModal}
      onConfirm={onDelete}
      confirmLoading={deleteRoleTrackerRuleMutation.isPending}
    />
  );
};
