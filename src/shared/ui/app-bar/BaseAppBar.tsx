import { LogoImage } from '@/shared/ui/image';
import { AppBar, Box, Divider, Toolbar, Typography } from '@mui/material';
import { type FC, Fragment, type ReactNode } from 'react';
import { ThemeToggleButton } from '@/shared/ui/theme';

type Props = {
  actions?: ReactNode;
  breadcrumbs?: ReactNode;
};

export const BaseAppBar: FC<Props> = ({ actions, breadcrumbs }) => {
  return (
    <Fragment>
      <AppBar position="static" color="inherit" elevation={0}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: 2, minWidth: 0 }}
          >
            <LogoImage width={32} height={32} />
            <Typography variant="h6" noWrap sx={{ mr: 3 }}>
              Capacity Planner
            </Typography>
            {breadcrumbs}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {actions}
            <ThemeToggleButton />
          </Box>
        </Toolbar>
      </AppBar>
      <Divider />
    </Fragment>
  );
};
