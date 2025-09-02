import { Box, IconButton, styled } from '@mui/material';
import type { ReactNode } from 'react';

const Row = styled(Box)(({ theme }) => ({
  gap: theme.spacing(1),
  display: 'flex',
  alignItems: 'center',
}));

export type ActionItem = {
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
        <IconButton
          key={index}
          size="small"
          onClick={action.onClick}
          loading={action.loading}
          disabled={action.disabled}
        >
          {action.icon}
        </IconButton>
      ))}
    </Row>
  );
};
