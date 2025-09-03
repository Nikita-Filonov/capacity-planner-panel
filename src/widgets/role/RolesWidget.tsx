import { Fragment, useState } from 'react';
import type { FullRole } from '@/entities/role/types';
import { RolesList, RolesToolbar } from '@/entities/role/ui';
import { UpdateRoleModal } from '@/features/role/update-role/ui';
import { CreateRoleModal } from '@/features/role/create-role/ui';
import { DeleteRoleModal } from '@/features/role/delete-role/ui';
import { RoleDetailsModal } from '@/features/role/role-details/ui/';
import { useGetRolesQuery } from '@/entities/role/api';

export const RolesWidget = () => {
  const [role, setRole] = useState<FullRole | null>(null);
  const [createRoleModal, setCreateRoleModal] = useState(false);
  const [updateRoleModal, setUpdateRoleModal] = useState(false);
  const [deleteRoleModal, setDeleteRoleModal] = useState(false);
  const [roleDetailsModal, setRoleDetailsModal] = useState(false);

  const getRolesQuery = useGetRolesQuery();
  const roles = getRolesQuery?.data?.roles ?? [];

  const onCreate = () => setCreateRoleModal(true);

  const onUpdate = (role: FullRole) => {
    setRole(role);
    setUpdateRoleModal(true);
  };

  const onDelete = (role: FullRole) => {
    setRole(role);
    setDeleteRoleModal(true);
  };

  const onDetails = (role: FullRole) => {
    setRole(role);
    setRoleDetailsModal(true);
  };

  return (
    <Fragment>
      <RolesToolbar
        loading={getRolesQuery.isFetching}
        onCreate={onCreate}
        onRefresh={getRolesQuery.refetch}
      />
      <RolesList
        loading={getRolesQuery.isPending}
        roles={roles}
        onOpenRole={onDetails}
        onEditRole={onUpdate}
        onDeleteRole={onDelete}
        onRoleDetails={onDetails}
      />
      <CreateRoleModal modal={createRoleModal} setModal={setCreateRoleModal} />
      {role && (
        <UpdateRoleModal
          role={role}
          modal={updateRoleModal}
          setModal={setUpdateRoleModal}
        />
      )}
      {role && (
        <DeleteRoleModal
          role={role}
          modal={deleteRoleModal}
          setModal={setDeleteRoleModal}
        />
      )}
      {role && (
        <RoleDetailsModal
          roleId={role.id}
          modal={roleDetailsModal}
          setModal={setRoleDetailsModal}
        />
      )}
    </Fragment>
  );
};
