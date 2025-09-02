import type { SimpleUser, UserId } from '@/entities/user/types';
import { type FC, useMemo } from 'react';
import { BaseSelect } from '@/shared/ui/select';
import type { SxProps, Theme } from '@mui/material';
import { getUserFullTitle } from '@/entities/user/libs';

type Props = {
  sx?: SxProps<Theme>;
  users: SimpleUser[];
  userId: UserId | null;
  disabled?: boolean;
  onSelectUserId: (userId: UserId | null) => void;
};

export const UserSelect: FC<Props> = (props) => {
  const { sx, users, userId, disabled, onSelectUserId } = props;

  const options = useMemo(
    () => [
      { title: 'Select user', value: 0 },
      ...users.map((user) => ({
        title: getUserFullTitle(user),
        value: user.id,
      })),
    ],
    [users],
  );

  return (
    <BaseSelect<UserId>
      sx={sx}
      label={'Select user'}
      value={userId}
      options={options}
      disabled={disabled}
      onSelect={onSelectUserId}
      placeholder="Select user"
    />
  );
};
