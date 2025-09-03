import { Fragment, useState } from 'react';
import { UsersList, UsersToolbar } from '@/entities/user/ui';
import { CreateUserModal } from '@/features/user/create-user/ui';
import { UpdateUserModal } from '@/features/user/update-user/ui';
import { DeleteUserModal } from '@/features/user/delete-user/ui';
import { UserDetailsModal } from '@/features/user/user-details/ui';
import type { FullUser } from '@/entities/user/types';
import { useGetUsersQuery } from '@/entities/user/api';

export const UsersWidget = () => {
  const [user, setUser] = useState<FullUser | null>(null);
  const [createUserModal, setCreateUserModal] = useState(false);
  const [updateUserModal, setUpdateUserModal] = useState(false);
  const [deleteUserModal, setDeleteUserModal] = useState(false);
  const [userDetailsModal, setUserDetailsModal] = useState(false);

  const getUsersQuery = useGetUsersQuery();
  const users = getUsersQuery?.data?.users ?? [];

  const onCreate = () => setCreateUserModal(true);

  const onUpdate = (user: FullUser) => {
    setUser(user);
    setUpdateUserModal(true);
  };

  const onDelete = (user: FullUser) => {
    setUser(user);
    setDeleteUserModal(true);
  };

  const onDetails = (user: FullUser) => {
    setUser(user);
    setUserDetailsModal(true);
  };

  return (
    <Fragment>
      <UsersToolbar
        loading={getUsersQuery.isFetching}
        onCreate={onCreate}
        onRefresh={getUsersQuery.refetch}
      />
      <UsersList
        loading={getUsersQuery.isPending}
        users={users}
        onOpenUser={onDetails}
        onEditUser={onUpdate}
        onDeleteUser={onDelete}
        onUserDetails={onDetails}
      />
      <CreateUserModal modal={createUserModal} setModal={setCreateUserModal} />
      {user && (
        <UpdateUserModal
          user={user}
          modal={updateUserModal}
          setModal={setUpdateUserModal}
        />
      )}
      {user && (
        <DeleteUserModal
          user={user}
          modal={deleteUserModal}
          setModal={setDeleteUserModal}
        />
      )}
      {user && (
        <UserDetailsModal
          userId={user.id}
          modal={userDetailsModal}
          setModal={setUserDetailsModal}
        />
      )}
    </Fragment>
  );
};
