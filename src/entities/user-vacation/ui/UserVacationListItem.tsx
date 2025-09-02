import TodayOutlinedIcon from '@mui/icons-material/TodayOutlined';
import { BaseListItem } from '@/shared/ui/list-item';
import type { UserVacation } from '@/entities/user-vacation/types';
import type { FC } from 'react';
import { getUserVacationTitle } from '@/entities/user-vacation/libs';
import { UserVacationListItemMenu } from './UserVacationListItemMenu';

type Props = {
  userVacation: UserVacation;
  onOpenUserVacation: (vacation: UserVacation) => void;
  onEditUserVacation: (vacation: UserVacation) => void;
  onDeleteUserVacation: (vacation: UserVacation) => void;
  onUserVacationDetails: (vacation: UserVacation) => void;
};

export const UserVacationListItem: FC<Props> = (props) => {
  const {
    userVacation,
    onOpenUserVacation,
    onEditUserVacation,
    onDeleteUserVacation,
    onUserVacationDetails,
  } = props;

  const onOpen = () => onOpenUserVacation(userVacation);

  return (
    <BaseListItem
      menu={
        <UserVacationListItemMenu
          userVacation={userVacation}
          onEditUserVacation={onEditUserVacation}
          onDeleteUserVacation={onDeleteUserVacation}
          onUserVacationDetails={onUserVacationDetails}
        />
      }
      icon={<TodayOutlinedIcon fontSize={'small'} />}
      title={getUserVacationTitle(userVacation)}
      subtitle={`${userVacation.startDate} — ${userVacation.endDate}`}
      onClick={onOpen}
    />
  );
};
