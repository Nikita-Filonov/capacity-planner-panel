import { IconButton, type SxProps, type Theme } from '@mui/material';
import type { FC, MouseEventHandler, PropsWithChildren } from 'react';

type Props = {
  sx?: SxProps<Theme>;
  onClick?: MouseEventHandler;
  loading?: boolean;
  disabled?: boolean;
} & PropsWithChildren;

export const BaseIconButton: FC<Props> = (props) => {
  const { sx, onClick, loading, disabled, children } = props;

  return (
    <IconButton
      sx={sx}
      size={'small'}
      onClick={onClick}
      loading={loading}
      disabled={disabled}
    >
      {children}
    </IconButton>
  );
};
