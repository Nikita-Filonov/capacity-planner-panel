import { BaseList } from '@/shared/ui/list';
import { RoleListItem } from '@/entities/role/ui';
import type { SimpleRole } from '@/entities/role/types';

type Props<Role extends SimpleRole> = {
  roles: Role[];
  loading: boolean;
  readonly?: boolean;
  onOpenRole: (role: Role) => void;
  onEditRole?: (role: Role) => void;
  onDeleteRole?: (role: Role) => void;
  onRoleDetails?: (role: Role) => void;
};

export const RolesList = <Role extends SimpleRole>(props: Props<Role>) => {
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
