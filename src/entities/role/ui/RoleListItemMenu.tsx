import {
  BaseMenu,
  BaseMenuItem,
  DeleteMenuItem,
  DetailsMenuItem,
  EditMenuItem,
} from '@/shared/ui/menu';
import { useState } from 'react';
import type { SimpleRole } from '@/entities/role/types';
import RuleIcon from '@mui/icons-material/Rule';
import { useAppNavigate } from '@/shared/routing/hooks';

type Props<Role extends SimpleRole> = {
  role: Role;
  onEditRole?: (role: Role) => void;
  onDeleteRole?: (role: Role) => void;
  onRoleDetails?: (role: Role) => void;
};

export const RoleListItemMenu = <Role extends SimpleRole>(
  props: Props<Role>,
) => {
  const { role, onEditRole, onDeleteRole, onRoleDetails } = props;
  const { goRoleTrackerRules } = useAppNavigate();
  const [menu, setMenu] = useState<null | HTMLElement>(null);

  const onClose = () => setMenu(null);

  const onEdit = () => {
    onClose();
    if (onEditRole) {
      onEditRole(role);
    }
  };

  const onDelete = () => {
    onClose();
    if (onDeleteRole) {
      onDeleteRole(role);
    }
  };

  const onDetails = () => {
    onClose();
    if (onRoleDetails) {
      onRoleDetails(role);
    }
  };

  const onTrackerRules = () => {
    onClose();
    goRoleTrackerRules({ roleId: role.id.toString() });
  };

  return (
    <BaseMenu menu={menu} setMenu={setMenu}>
      <DetailsMenuItem onClick={onDetails} />
      <EditMenuItem onClick={onEdit} />
      <DeleteMenuItem onClick={onDelete} />
      <BaseMenuItem
        icon={<RuleIcon fontSize={'small'} />}
        title={'Tracker rules'}
        onClick={onTrackerRules}
      />
    </BaseMenu>
  );
};
