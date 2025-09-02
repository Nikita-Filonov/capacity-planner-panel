import { Box, SxProps, Theme, Typography } from '@mui/material';
import { FC, ReactNode } from 'react';
import { SettingsManager } from '@/shared/config/settings';
import { BaseImage } from '@/shared/ui/image';

type EmptyViewProps = {
  sx?: SxProps<Theme>;
  title?: string;
  description?: string | ReactNode;
};

export const EmptyView: FC<EmptyViewProps> = (props) => {
  const {
    sx,
    title = 'Nothing here yet',
    description = 'Try adding new items',
  } = props;

  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        ...sx,
      }}
    >
      <BaseImage
        src={SettingsManager.getStaticFileUrl('empty.png')}
        width={150}
        height={150}
      />
      <Typography sx={{ mt: 2 }} variant={'h6'}>
        {title}
      </Typography>
      <Typography sx={{ textAlign: 'center' }}>{description}</Typography>
    </Box>
  );
};
