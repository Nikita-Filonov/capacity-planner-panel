import { Fragment, useState } from 'react';
import type { UserVacation } from '@/entities/user-vacation/types';
import { useUserVacationsRouteParams } from '@/shared/routing/hooks';
import {
  UserVacationsList,
  UserVacationsToolbar,
} from '@/entities/user-vacation/ui';
import { UpdateUserVacationModal } from '@/features/user-vacation/update-user-vacation/ui';
import { CreateUserVacationModal } from '@/features/user-vacation/create-user-vacation/ui';
import { DeleteUserVacationModal } from '@/features/user-vacation/delete-user-vacation/ui';
import { UserVacationDetailsModal } from '@/features/user-vacation/user-vacation-details/ui';
import { useGetUserVacationsQuery } from '@/entities/user-vacation/api';

export const UserVacationsWidget = () => {
  const { userId } = useUserVacationsRouteParams();

  const [userVacation, setUserVacation] = useState<UserVacation | null>(null);
  const [createUserVacationModal, setCreateUserVacationModal] = useState(false);
  const [updateUserVacationModal, setUpdateUserVacationModal] = useState(false);
  const [deleteUserVacationModal, setDeleteUserVacationModal] = useState(false);
  const [userVacationDetailsModal, setUserVacationDetailsModal] =
    useState(false);

  const getUserVacationsQuery = useGetUserVacationsQuery({ userId });
  const userVacations = getUserVacationsQuery?.data?.vacations ?? [];

  const onCreate = () => setCreateUserVacationModal(true);

  const onUpdate = (vacation: UserVacation) => {
    setUserVacation(vacation);
    setUpdateUserVacationModal(true);
  };

  const onDelete = (vacation: UserVacation) => {
    setUserVacation(vacation);
    setDeleteUserVacationModal(true);
  };

  const onDetails = (vacation: UserVacation) => {
    setUserVacation(vacation);
    setUserVacationDetailsModal(true);
  };

  return (
    <Fragment>
      <UserVacationsToolbar
        loading={getUserVacationsQuery.isFetching}
        onCreate={onCreate}
        onRefresh={getUserVacationsQuery.refetch}
      />
      <UserVacationsList
        loading={getUserVacationsQuery.isPending}
        userVacations={userVacations}
        onOpenUserVacation={onDetails}
        onEditUserVacation={onUpdate}
        onDeleteUserVacation={onDelete}
        onUserVacationDetails={onDetails}
      />
      <CreateUserVacationModal
        modal={createUserVacationModal}
        setModal={setCreateUserVacationModal}
        userId={userId}
      />
      {userVacation && (
        <UpdateUserVacationModal
          modal={updateUserVacationModal}
          setModal={setUpdateUserVacationModal}
          userVacation={userVacation}
        />
      )}
      {userVacation && (
        <DeleteUserVacationModal
          modal={deleteUserVacationModal}
          setModal={setDeleteUserVacationModal}
          userVacation={userVacation}
        />
      )}
      {userVacation && (
        <UserVacationDetailsModal
          modal={userVacationDetailsModal}
          setModal={setUserVacationDetailsModal}
          userVacationId={userVacation.id}
        />
      )}
    </Fragment>
  );
};
