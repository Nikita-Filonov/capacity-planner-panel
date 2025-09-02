import { Box, styled, type SxProps, type Theme } from '@mui/material';
import type { ReactNode } from 'react';

const Root = styled(Box)(({ theme }) => ({
  gap: theme.spacing(1),
  display: 'flex',
  alignItems: 'center',
}));

const Right = styled(Box)(({ theme }) => ({
  marginLeft: 'auto',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  flexWrap: 'wrap',
}));

type Props = {
  sx?: SxProps<Theme>;
  title?: ReactNode;
  right?: ReactNode;
};

export const HeaderView = ({ sx, title, right }: Props) => {
  return (
    <Root sx={sx}>
      {title && title}
      <Right>{right}</Right>
    </Root>
  );
};
