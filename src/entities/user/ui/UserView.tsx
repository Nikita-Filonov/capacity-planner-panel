import type { SimpleUser } from '@/entities/user/types';
import type { FC } from 'react';
import { Box, Divider, Stack, Typography } from '@mui/material';
import { BaseAvatar } from '@/shared/ui/avatar';
import { BaseChip } from '@/shared/ui/chip';
import { styled } from '@mui/material/styles';

type Props = {
  user: SimpleUser;
};

const Name = styled(Typography)({
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

// TODO брать два символа
export const UserView: FC<Props> = ({ user }) => {
  return (
    <Box>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction="row" alignItems="center" spacing={2}>
          <BaseAvatar>{user.username?.charAt(0).toUpperCase()}</BaseAvatar>
          <Name fontWeight={600}>{user.username}</Name>
        </Stack>
        <BaseChip label={user.role.name} color="default" />
      </Stack>
      <Divider sx={{ mt: 2 }} />
    </Box>
  );
};
