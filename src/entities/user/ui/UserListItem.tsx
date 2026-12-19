import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import { BaseListItem } from '@/shared/ui/list-item';
import type { SimpleUser } from '@/entities/user/types';
import { UserListItemMenu } from './UserListItemMenu';
import { getUserTitle } from '@/entities/user/libs';

type Props<User extends SimpleUser> = {
  user: User;
  readonly?: boolean;
  onOpenUser: (user: User) => void;
  onEditUser?: (user: User) => void;
  onDeleteUser?: (user: User) => void;
  onUserDetails?: (user: User) => void;
};

export const UserListItem = <User extends SimpleUser>(props: Props<User>) => {
  const {
    user,
    readonly,
    onOpenUser,
    onEditUser,
    onDeleteUser,
    onUserDetails,
  } = props;

  const onDetails = () => onOpenUser(user);

  return (
    <BaseListItem
      menu={
        !readonly && (
          <UserListItemMenu
            user={user}
            onEditUser={onEditUser}
            onDeleteUser={onDeleteUser}
            onUserDetails={onUserDetails}
          />
        )
      }
      icon={<PersonOutlineIcon />}
      title={getUserTitle(user)}
      subtitle={user.role.name}
      onClick={onDetails}
    />
  );
};
