import {
  BaseMenu,
  DeleteMenuItem,
  DetailsMenuItem,
  EditMenuItem,
} from '@/shared/ui/menu';
import { type FC, useState } from 'react';
import type { UserVacation } from '@/entities/user-vacation/types';

type Props = {
  userVacation: UserVacation;
  onEditUserVacation: (vacation: UserVacation) => void;
  onDeleteUserVacation: (vacation: UserVacation) => void;
  onUserVacationDetails: (vacation: UserVacation) => void;
};

export const UserVacationListItemMenu: FC<Props> = (props) => {
  const {
    userVacation,
    onEditUserVacation,
    onDeleteUserVacation,
    onUserVacationDetails,
  } = props;
  const [menu, setMenu] = useState<null | HTMLElement>(null);

  const onClose = () => setMenu(null);

  const onEdit = () => {
    onClose();
    onEditUserVacation(userVacation);
  };

  const onDelete = () => {
    onClose();
    onDeleteUserVacation(userVacation);
  };

  const onDetails = () => {
    onClose();
    onUserVacationDetails(userVacation);
  };

  return (
    <BaseMenu menu={menu} setMenu={setMenu}>
      <DetailsMenuItem onClick={onDetails} />
      <EditMenuItem onClick={onEdit} />
      <DeleteMenuItem onClick={onDelete} />
    </BaseMenu>
  );
};
