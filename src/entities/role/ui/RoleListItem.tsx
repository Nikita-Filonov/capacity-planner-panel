import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import { BaseListItem } from '@/shared/ui/list-item';
import type { SimpleRole } from '@/entities/role/types';
import { RoleListItemMenu } from './RoleListItemMenu';
import { getRoleTitle } from '@/entities/role/libs';

type Props<Role extends SimpleRole> = {
  role: Role;
  readonly?: boolean;
  onOpenRole: (role: Role) => void;
  onEditRole?: (role: Role) => void;
  onDeleteRole?: (role: Role) => void;
  onRoleDetails?: (role: Role) => void;
};

export const RoleListItem = <Role extends SimpleRole>(props: Props<Role>) => {
  const {
    role,
    readonly,
    onOpenRole,
    onEditRole,
    onDeleteRole,
    onRoleDetails,
  } = props;

  const onSelect = () => onOpenRole(role);

  return (
    <BaseListItem
      menu={
        !readonly && (
          <RoleListItemMenu
            role={role}
            onEditRole={onEditRole}
            onDeleteRole={onDeleteRole}
            onRoleDetails={onRoleDetails}
          />
        )
      }
      icon={<ManageAccountsOutlinedIcon />}
      title={getRoleTitle(role)}
      onClick={onSelect}
    />
  );
};
