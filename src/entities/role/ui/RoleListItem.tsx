import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import { BaseListItem } from '@/shared/ui/list-item';
import type { Role } from '@/entities/role/types';
import type { FC } from 'react';
import { RoleListItemMenu } from './RoleListItemMenu';
import { getRoleTitle } from '@/entities/role/libs';

type Props = {
  role: Role;
  readonly?: boolean;
  onOpenRole: (user: Role) => void;
  onEditRole?: (user: Role) => void;
  onDeleteRole?: (user: Role) => void;
  onRoleDetails?: (user: Role) => void;
};

export const RoleListItem: FC<Props> = (props) => {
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
