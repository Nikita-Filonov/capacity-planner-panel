import {
  BaseMenu,
  DeleteMenuItem,
  DetailsMenuItem,
  EditMenuItem,
} from '@/shared/ui/menu';
import { type FC, useState } from 'react';
import type { RoleTrackerRule } from '@/entities/role-tracker-rule/types';

type Props = {
  roleTrackerRule: RoleTrackerRule;
  onEditRoleTrackerRule: (rule: RoleTrackerRule) => void;
  onDeleteRoleTrackerRule: (rule: RoleTrackerRule) => void;
  onRoleTrackerRuleDetails: (rule: RoleTrackerRule) => void;
};

export const RoleTrackerRuleListItemMenu: FC<Props> = (props) => {
  const {
    roleTrackerRule,
    onEditRoleTrackerRule,
    onDeleteRoleTrackerRule,
    onRoleTrackerRuleDetails,
  } = props;
  const [menu, setMenu] = useState<null | HTMLElement>(null);

  const onClose = () => setMenu(null);

  const onEdit = () => {
    onClose();
    onEditRoleTrackerRule(roleTrackerRule);
  };

  const onDelete = () => {
    onClose();
    onDeleteRoleTrackerRule(roleTrackerRule);
  };

  const onDetails = () => {
    onClose();
    onRoleTrackerRuleDetails(roleTrackerRule);
  };

  return (
    <BaseMenu menu={menu} setMenu={setMenu}>
      <DetailsMenuItem onClick={onDetails} />
      <EditMenuItem onClick={onEdit} />
      <DeleteMenuItem onClick={onDelete} />
    </BaseMenu>
  );
};
