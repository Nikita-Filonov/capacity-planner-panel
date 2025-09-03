import { RolesList } from '@/entities/role/ui';
import { useGetRolesQuery } from '@/entities/role/api';
import { useAppNavigate } from '@/shared/routing/hooks';

export const PreviewRolesList = () => {
  const { goRoles } = useAppNavigate();

  const getRolesQuery = useGetRolesQuery();
  const roles = getRolesQuery?.data?.roles ?? [];

  return (
    <RolesList
      roles={roles.slice(0, 5)}
      loading={getRolesQuery.isPending}
      readonly={true}
      onOpenRole={goRoles}
    />
  );
};
