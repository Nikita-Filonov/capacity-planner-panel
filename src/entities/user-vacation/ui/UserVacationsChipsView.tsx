import type { UserVacation } from '@/entities/user-vacation/types';
import type { FC } from 'react';
import { BaseChip } from '@/shared/ui/chip';
import { getUserVacationFullTitle } from '@/entities/user-vacation/libs';
import { ChipsView } from '@/shared/ui/views';

type Props = {
  userVacations: UserVacation[];
};

export const UserVacationsChipsView: FC<Props> = ({ userVacations }) => {
  if (userVacations.length === 0) {
    return <BaseChip label={'No vacations'} color={'default'} />;
  }

  return (
    <ChipsView>
      {userVacations.map((vacation) => (
        <BaseChip
          key={vacation.id}
          label={`${getUserVacationFullTitle(vacation)}`}
          color={'default'}
        />
      ))}
    </ChipsView>
  );
};
