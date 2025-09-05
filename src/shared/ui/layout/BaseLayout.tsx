import { Box, Container } from '@mui/material';
import { SxProps } from '@mui/system';
import { FC, PropsWithChildren, type ReactNode } from 'react';
import { BaseAppBar } from '@/shared/ui/app-bar';

type Props = {
  sx?: SxProps;
  actions?: ReactNode;
  breadcrumbs?: ReactNode;
} & PropsWithChildren;

export const BaseLayout: FC<Props> = (props) => {
  const { sx, actions, breadcrumbs, children } = props;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <BaseAppBar actions={actions} breadcrumbs={breadcrumbs} />

      <Container
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          py: 2,
          ...sx,
        }}
        maxWidth="xl"
      >
        {children}
      </Container>
    </Box>
  );
};
