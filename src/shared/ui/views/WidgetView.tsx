import { SxProps, Theme, Typography } from '@mui/material';
import { FC, Fragment, ReactNode } from 'react';
import { BasePaper } from '@/shared/ui/paper';
import { LoadingView } from './LoadingView';
import { HeaderView } from './HeaderView';
import { type ActionItem, ActionsView } from './ActionsView';

type Props = {
  sx?: SxProps<Theme>;
  title?: string | ReactNode;
  label?: ReactNode;
  loading?: boolean;
  actions?: ActionItem[];
  children?: ReactNode;
};

export const WidgetView: FC<Props> = (props) => {
  const { sx, title, label, loading, actions, children } = props;

  return (
    <BasePaper sx={sx}>
      <HeaderView
        title={
          <Fragment>
            <Typography variant={'h6'}>{title}</Typography>
            {label && <span style={{ marginLeft: 8 }}>{label}</span>}
          </Fragment>
        }
        right={<ActionsView items={actions} />}
      />
      {loading ? <LoadingView sx={{ height: 300 }} /> : children}
    </BasePaper>
  );
};
