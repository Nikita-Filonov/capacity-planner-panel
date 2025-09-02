import RuleIcon from '@mui/icons-material/Rule';
import { BaseListItem } from '@/shared/ui/list-item';
import type { RoleTrackerRule } from '@/entities/role-tracker-rule/types';
import type { FC } from 'react';
import { getRoleTrackerRuleTitle } from '@/entities/role-tracker-rule/libs';
import { RoleTrackerRuleListItemMenu } from './RoleTrackerRuleListItemMenu';

type Props = {
  roleTrackerRule: RoleTrackerRule;
  onOpenRoleTrackerRule: (rule: RoleTrackerRule) => void;
  onEditRoleTrackerRule: (rule: RoleTrackerRule) => void;
  onDeleteRoleTrackerRule: (rule: RoleTrackerRule) => void;
  onRoleTrackerRuleDetails: (rule: RoleTrackerRule) => void;
};

export const RoleTrackerRuleListItem: FC<Props> = (props) => {
  const {
    roleTrackerRule,
    onOpenRoleTrackerRule,
    onEditRoleTrackerRule,
    onDeleteRoleTrackerRule,
    onRoleTrackerRuleDetails,
  } = props;

  const onOpen = () => onOpenRoleTrackerRule(roleTrackerRule);

  return (
    <BaseListItem
      menu={
        <RoleTrackerRuleListItemMenu
          roleTrackerRule={roleTrackerRule}
          onEditRoleTrackerRule={onEditRoleTrackerRule}
          onDeleteRoleTrackerRule={onDeleteRoleTrackerRule}
          onRoleTrackerRuleDetails={onRoleTrackerRuleDetails}
        />
      }
      icon={<RuleIcon fontSize={'small'} />}
      title={getRoleTrackerRuleTitle(roleTrackerRule)}
      subtitle={roleTrackerRule.trackerFieldType}
      onClick={onOpen}
    />
  );
};
