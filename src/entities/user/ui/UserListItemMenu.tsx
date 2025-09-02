import {
  BaseMenu,
  BaseMenuItem,
  DeleteMenuItem,
  DetailsMenuItem,
  EditMenuItem,
} from '@/shared/ui/menu';
import { useState } from 'react';
import type { SimpleUser } from '@/entities/user/types';
import { useAppNavigate } from '@/shared/routing/hooks';
import TodayOutlinedIcon from '@mui/icons-material/TodayOutlined';

type Props<User extends SimpleUser> = {
  user: User;
  onEditUser?: (user: User) => void;
  onDeleteUser?: (user: User) => void;
  onUserDetails?: (user: User) => void;
};

export const UserListItemMenu = <User extends SimpleUser>(
  props: Props<User>,
) => {
  const { user, onEditUser, onDeleteUser, onUserDetails } = props;
  const { goUserVacations } = useAppNavigate();
  const [menu, setMenu] = useState<null | HTMLElement>(null);

  const onClose = () => setMenu(null);

  const onEdit = () => {
    onClose();
    if (onEditUser) {
      onEditUser(user);
    }
  };

  const onDelete = () => {
    onClose();
    if (onDeleteUser) {
      onDeleteUser(user);
    }
  };

  const onDetails = () => {
    onClose();
    if (onUserDetails) {
      onUserDetails(user);
    }
  };

  const onVacations = () => {
    onClose();
    goUserVacations({ userId: user.id.toString() });
  };

  return (
    <BaseMenu menu={menu} setMenu={setMenu}>
      <DetailsMenuItem onClick={onDetails} />
      <EditMenuItem onClick={onEdit} />
      <DeleteMenuItem onClick={onDelete} />
      <BaseMenuItem
        icon={<TodayOutlinedIcon fontSize={'small'} />}
        title={'Vacations'}
        onClick={onVacations}
      />
    </BaseMenu>
  );
};
