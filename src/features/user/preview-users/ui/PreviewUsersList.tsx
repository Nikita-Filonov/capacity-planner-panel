import { useAppNavigate } from '@/shared/routing/hooks';
import { UsersList } from '@/entities/user/ui';
import { useGetUsersQuery } from '@/entities/user/api';

export const PreviewUsersList = () => {
  const { goUsers } = useAppNavigate();

  const getUsersQuery = useGetUsersQuery();
  const users = getUsersQuery?.data?.users ?? [];

  return (
    <UsersList
      users={users.slice(0, 5)}
      loading={getUsersQuery.isPending}
      readonly={true}
      onOpenUser={goUsers}
    />
  );
};
