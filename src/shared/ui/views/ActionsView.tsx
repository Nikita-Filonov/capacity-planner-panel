import { Box, styled, type SxProps, type Theme } from '@mui/material';
import type { ReactNode } from 'react';
import { BaseIconButton } from '@/shared/ui/button';

const Row = styled(Box)(({ theme }) => ({
  gap: theme.spacing(1),
  display: 'flex',
  alignItems: 'center',
}));

export type ActionItem = {
  sx?: SxProps<Theme>;
  key?: string;
  icon?: ReactNode;
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
};

type Props = {
  items?: ActionItem[];
};

export const ActionsView = ({ items }: Props) => {
  if (!items?.length) {
    return null;
  }

  return (
    <Row>
      {items.map((action, index) => (
        <BaseIconButton
          sx={action.sx}
          key={index}
          onClick={action.onClick}
          loading={action.loading}
          disabled={action.disabled}
        >
          {action.icon}
        </BaseIconButton>
      ))}
    </Row>
  );
};
