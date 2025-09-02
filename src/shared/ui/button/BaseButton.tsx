import { Button, type SxProps, type Theme } from '@mui/material';
import type { FC, MouseEventHandler, PropsWithChildren } from 'react';

type Props = {
  sx?: SxProps<Theme>;
  onClick: MouseEventHandler;
  loading?: boolean;
  disabled?: boolean;
} & PropsWithChildren;

export const BaseButton: FC<Props> = (props) => {
  const { sx, onClick, loading, disabled, children } = props;

  return (
    <Button
      sx={sx}
      size={'small'}
      onClick={onClick}
      loading={loading}
      variant={'outlined'}
      disabled={disabled}
    >
      {children}
    </Button>
  );
};
