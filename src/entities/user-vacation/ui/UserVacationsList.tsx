import { type FC } from 'react';
import { BaseList } from '@/shared/ui/list';
import { UserVacationListItem } from './UserVacationListItem';
import type { UserVacation } from '@/entities/user-vacation/types';

type Props = {
  loading: boolean;
  userVacations: UserVacation[];
  onOpenUserVacation: (vacation: UserVacation) => void;
  onEditUserVacation: (vacation: UserVacation) => void;
  onDeleteUserVacation: (vacation: UserVacation) => void;
  onUserVacationDetails: (vacation: UserVacation) => void;
};

export const UserVacationsList: FC<Props> = (props) => {
  const {
    loading,
    userVacations,
    onOpenUserVacation,
    onEditUserVacation,
    onDeleteUserVacation,
    onUserVacationDetails,
  } = props;

  return (
    <BaseList
      entity={'user vacations'}
      length={userVacations.length}
      loading={loading}
    >
      {userVacations.map((vacation, index) => (
        <UserVacationListItem
          key={index}
          userVacation={vacation}
          onOpenUserVacation={onOpenUserVacation}
          onEditUserVacation={onEditUserVacation}
          onDeleteUserVacation={onDeleteUserVacation}
          onUserVacationDetails={onUserVacationDetails}
        />
      ))}
    </BaseList>
  );
};
