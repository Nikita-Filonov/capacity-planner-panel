import { type FC } from 'react';
import { BaseList } from '@/shared/ui/list';
import { RoleTrackerRuleListItem } from './RoleTrackerRuleListItem';
import type { RoleTrackerRule } from '@/entities/role-tracker-rule/types';

type Props = {
  loading: boolean;
  roleTrackerRules: RoleTrackerRule[];
  onOpenRoleTrackerRule: (rule: RoleTrackerRule) => void;
  onEditRoleTrackerRule: (rule: RoleTrackerRule) => void;
  onDeleteRoleTrackerRule: (rule: RoleTrackerRule) => void;
  onRoleTrackerRuleDetails: (rule: RoleTrackerRule) => void;
};

export const RoleTrackerRulesList: FC<Props> = (props) => {
  const {
    loading,
    roleTrackerRules,
    onOpenRoleTrackerRule,
    onEditRoleTrackerRule,
    onDeleteRoleTrackerRule,
    onRoleTrackerRuleDetails,
  } = props;

  return (
    <BaseList
      entity={'role tracker rules'}
      length={roleTrackerRules.length}
      loading={loading}
    >
      {roleTrackerRules.map((rule, index) => (
        <RoleTrackerRuleListItem
          key={index}
          roleTrackerRule={rule}
          onOpenRoleTrackerRule={onOpenRoleTrackerRule}
          onEditRoleTrackerRule={onEditRoleTrackerRule}
          onDeleteRoleTrackerRule={onDeleteRoleTrackerRule}
          onRoleTrackerRuleDetails={onRoleTrackerRuleDetails}
        />
      ))}
    </BaseList>
  );
};
