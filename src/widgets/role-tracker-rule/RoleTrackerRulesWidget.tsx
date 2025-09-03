import { Fragment, useState } from 'react';
import { useRoleTrackerRulesRouteParams } from '@/shared/routing/hooks';
import { UpdateRoleTrackerRuleModal } from '@/features/role-tracker-rule/update-role-tracker-rule/ui';
import { CreateRoleTrackerRuleModal } from '@/features/role-tracker-rule/create-role-tracker-rule/ui';
import { DeleteRoleTrackerRuleModal } from '@/features/role-tracker-rule/delete-role-tracker-rule/ui';
import { RoleTrackerRuleDetailsModal } from '@/features/role-tracker-rule/role-tracker-rule-details/ui';
import { useGetRoleTrackerRulesQuery } from '@/entities/role-tracker-rule/api';
import type { RoleTrackerRule } from '@/entities/role-tracker-rule/types';
import {
  RoleTrackerRulesList,
  RoleTrackerRulesToolbar,
} from '@/entities/role-tracker-rule/ui';

export const RoleTrackerRulesWidget = () => {
  const { roleId } = useRoleTrackerRulesRouteParams();

  const [roleTrackerRule, setRoleTrackerRule] =
    useState<RoleTrackerRule | null>(null);
  const [createRoleTrackerRuleModal, setCreateRoleTrackerRuleModal] =
    useState(false);
  const [updateRoleTrackerRuleModal, setUpdateRoleTrackerRuleModal] =
    useState(false);
  const [deleteRoleTrackerRuleModal, setDeleteRoleTrackerRuleModal] =
    useState(false);
  const [roleTrackerRuleDetailsModal, setRoleTrackerRuleDetailsModal] =
    useState(false);

  const getRoleTrackerRulesQuery = useGetRoleTrackerRulesQuery({ roleId });
  const roleTrackerRules = getRoleTrackerRulesQuery?.data?.rules ?? [];

  const onCreate = () => setCreateRoleTrackerRuleModal(true);

  const onUpdate = (rule: RoleTrackerRule) => {
    setRoleTrackerRule(rule);
    setUpdateRoleTrackerRuleModal(true);
  };

  const onDelete = (rule: RoleTrackerRule) => {
    setRoleTrackerRule(rule);
    setDeleteRoleTrackerRuleModal(true);
  };

  const onDetails = (rule: RoleTrackerRule) => {
    setRoleTrackerRule(rule);
    setRoleTrackerRuleDetailsModal(true);
  };

  return (
    <Fragment>
      <RoleTrackerRulesToolbar
        loading={getRoleTrackerRulesQuery.isFetching}
        onCreate={onCreate}
        onRefresh={getRoleTrackerRulesQuery.refetch}
      />
      <RoleTrackerRulesList
        loading={getRoleTrackerRulesQuery.isPending}
        roleTrackerRules={roleTrackerRules}
        onOpenRoleTrackerRule={onDetails}
        onEditRoleTrackerRule={onUpdate}
        onDeleteRoleTrackerRule={onDelete}
        onRoleTrackerRuleDetails={onDetails}
      />
      <CreateRoleTrackerRuleModal
        modal={createRoleTrackerRuleModal}
        setModal={setCreateRoleTrackerRuleModal}
        roleId={roleId}
      />
      {roleTrackerRule && (
        <UpdateRoleTrackerRuleModal
          modal={updateRoleTrackerRuleModal}
          setModal={setUpdateRoleTrackerRuleModal}
          roleTrackerRule={roleTrackerRule}
        />
      )}
      {roleTrackerRule && (
        <DeleteRoleTrackerRuleModal
          modal={deleteRoleTrackerRuleModal}
          setModal={setDeleteRoleTrackerRuleModal}
          roleTrackerRule={roleTrackerRule}
        />
      )}
      {roleTrackerRule && (
        <RoleTrackerRuleDetailsModal
          modal={roleTrackerRuleDetailsModal}
          setModal={setRoleTrackerRuleDetailsModal}
          roleTrackerRuleId={roleTrackerRule.id}
        />
      )}
    </Fragment>
  );
};
