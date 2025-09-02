import { type FC, useMemo } from 'react';
import { BaseSelect } from '@/shared/ui/select';
import { UserVacationReason } from '@/entities/user-vacation/types';
import { getUserVacationReasonTitle } from '@/entities/user-vacation/libs';

type Props = {
  reason: UserVacationReason | null;
  onSelectReason: (reason: UserVacationReason | null) => void;
};

export const UserVacationReasonSelect: FC<Props> = (props) => {
  const { reason, onSelectReason } = props;

  const options = useMemo(
    () => [
      { title: '📝 Select reason', value: null },
      {
        title: getUserVacationReasonTitle(UserVacationReason.OTHER),
        value: UserVacationReason.OTHER,
      },
      {
        title: getUserVacationReasonTitle(UserVacationReason.DAY_OFF),
        value: UserVacationReason.DAY_OFF,
      },
      {
        title: getUserVacationReasonTitle(UserVacationReason.HOLIDAY),
        value: UserVacationReason.HOLIDAY,
      },
      {
        title: getUserVacationReasonTitle(UserVacationReason.VACATION),
        value: UserVacationReason.VACATION,
      },
      {
        title: getUserVacationReasonTitle(UserVacationReason.SICK_LEAVE),
        value: UserVacationReason.SICK_LEAVE,
      },
      {
        title: getUserVacationReasonTitle(UserVacationReason.OUT_OF_OFFICE),
        value: UserVacationReason.OUT_OF_OFFICE,
      },
    ],
    [],
  );

  return (
    <BaseSelect<UserVacationReason>
      label={'Select reason'}
      value={reason}
      options={options}
      onSelect={onSelectReason}
      placeholder="Select reason"
    />
  );
};
