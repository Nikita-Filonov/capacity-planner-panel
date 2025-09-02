import { BaseList } from '@/shared/ui/list';
import { UserListItem } from '@/entities/user/ui';
import type { SimpleUser } from '@/entities/user/types';

type Props<User extends SimpleUser> = {
  users: User[];
  loading: boolean;
  readonly?: boolean;
  onOpenUser: (user: User) => void;
  onEditUser?: (user: User) => void;
  onDeleteUser?: (user: User) => void;
  onUserDetails?: (user: User) => void;
};

export const UsersList = <User extends SimpleUser>(props: Props<User>) => {
  const {
    users,
    loading,
    readonly,
    onOpenUser,
    onEditUser,
    onDeleteUser,
    onUserDetails,
  } = props;

  return (
    <BaseList entity={'users'} length={users.length} loading={loading}>
      {users.map((user, index) => (
        <UserListItem
          key={index}
          user={user}
          readonly={readonly}
          onOpenUser={onOpenUser}
          onEditUser={onEditUser}
          onDeleteUser={onDeleteUser}
          onUserDetails={onUserDetails}
        />
      ))}
    </BaseList>
  );
};
