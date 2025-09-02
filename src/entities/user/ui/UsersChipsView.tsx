import type { SimpleUser } from '@/entities/user/types';
import type { FC } from 'react';
import { BaseChip } from '@/shared/ui/chip';
import { ChipsView } from '@/shared/ui/views';
import { getUserFullTitle } from '@/entities/user/libs';

type Props = {
  users: SimpleUser[];
};

export const UsersChipsView: FC<Props> = ({ users }) => {
  if (users.length === 0) {
    return <BaseChip label={'No users'} color={'default'} />;
  }

  return (
    <ChipsView>
      {users.map((user) => (
        <BaseChip
          key={user.id}
          label={getUserFullTitle(user)}
          color={'default'}
        />
      ))}
    </ChipsView>
  );
};
