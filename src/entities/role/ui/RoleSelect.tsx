import type { RoleId, SimpleRole } from '@/entities/role/types';
import { type FC, useMemo } from 'react';
import { BaseSelect } from '@/shared/ui/select';
import { getRoleTitle } from '@/entities/role/libs';

type Props = {
  roles: SimpleRole[];
  roleId: RoleId | null;
  onSelectRoleId: (roleId: RoleId | null) => void;
};

export const RoleSelect: FC<Props> = (props) => {
  const { roles, roleId, onSelectRoleId } = props;

  const options = useMemo(
    () => [
      { title: 'Select role', value: 0 },
      ...roles.map((role) => ({
        title: getRoleTitle(role),
        value: role.id,
      })),
    ],
    [roles],
  );

  return (
    <BaseSelect<RoleId>
      sx={{ mt: 3 }}
      label={'Select role'}
      value={roleId}
      options={options}
      onSelect={onSelectRoleId}
      placeholder="Select role"
    />
  );
};
