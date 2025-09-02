import { type FC } from 'react';
import { BaseList } from '@/shared/ui/list';
import { RoleListItem } from '@/entities/role/ui';
import type { Role } from '@/entities/role/types';

type Props = {
  roles: Role[];
  loading: boolean;
  readonly?: boolean;
  onOpenRole: (role: Role) => void;
  onEditRole?: (role: Role) => void;
  onDeleteRole?: (role: Role) => void;
  onRoleDetails?: (role: Role) => void;
};

export const RolesList: FC<Props> = (props) => {
  const {
    roles,
    loading,
    readonly,
    onOpenRole,
    onEditRole,
    onDeleteRole,
    onRoleDetails,
  } = props;

  return (
    <BaseList entity={'roles'} length={roles.length} loading={loading}>
      {roles.map((role, index) => (
        <RoleListItem
          key={index}
          role={role}
          readonly={readonly}
          onOpenRole={onOpenRole}
          onEditRole={onEditRole}
          onDeleteRole={onDeleteRole}
          onRoleDetails={onRoleDetails}
        />
      ))}
    </BaseList>
  );
};
