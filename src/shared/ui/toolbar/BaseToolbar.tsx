import { SxProps, Theme, Typography } from '@mui/material';
import { type FC } from 'react';
import { BasePaper } from '@/shared/ui/paper';
import { type ActionItem, ActionsView, HeaderView } from '@/shared/ui/views';

type Props = {
  sx?: SxProps<Theme>;
  title: string;
  actions?: ActionItem[];
};

export const BaseToolbar: FC<Props> = (props) => {
  const { sx, title, actions } = props;

  return (
    <BasePaper sx={sx}>
      <HeaderView
        title={<Typography variant={'h6'}>{title}</Typography>}
        right={<ActionsView items={actions} />}
      />
    </BasePaper>
  );
};
