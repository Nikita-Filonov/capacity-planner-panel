import type { SimpleUser } from '@/entities/user/types';
import type { FC } from 'react';
import { Box, Divider, Stack, Typography } from '@mui/material';
import { BaseAvatar } from '@/shared/ui/avatar';
import { BaseChip } from '@/shared/ui/chip';
import { styled } from '@mui/material/styles';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import { BaseIconButton } from '@/shared/ui/button';

type Props = {
  user: SimpleUser;
  onUserDetails?: (user: SimpleUser) => void;
};

const Name = styled(Typography)({
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

export const UserView: FC<Props> = ({ user, onUserDetails }) => {
  const onDetails = () => {
    if (onUserDetails) {
      onUserDetails(user);
    }
  };

  return (
    <Box>
      <Stack
        direction="row"
        sx={{ alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <BaseAvatar>{user.username?.charAt(0).toUpperCase()}</BaseAvatar>
          <Name sx={{ fontWeight: 600 }}>{user.username}</Name>
        </Stack>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <BaseChip label={user.role.name} color="default" />
          {onUserDetails && (
            <BaseIconButton onClick={onDetails}>
              <ArticleOutlinedIcon fontSize={'small'} />
            </BaseIconButton>
          )}
        </Stack>
      </Stack>
      <Divider sx={{ mt: 2 }} />
    </Box>
  );
};
