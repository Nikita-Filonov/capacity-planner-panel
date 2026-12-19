import { List, type SxProps, type Theme, Typography } from '@mui/material';
import { type FC, Fragment, type PropsWithChildren, useMemo } from 'react';
import {
  ActionItem,
  ActionsView,
  EmptyView,
  HeaderView,
  LoadingView,
} from '@/shared/ui/views';

type Props = {
  sx?: SxProps<Theme>;
  title?: string;
  entity?: string;
  length?: number;
  loading?: boolean;
  actions?: ActionItem[];
} & PropsWithChildren;

export const BaseList: FC<Props> = (props) => {
  const { sx, title, entity, length, loading, actions, children } = props;

  const empty = useMemo(() => length === 0, [length]);

  return (
    <Fragment>
      {title && (
        <HeaderView
          title={<Typography sx={{ fontWeight: 'bold' }}>{title}</Typography>}
          right={
            <Fragment>
              {length != null && (
                <Typography variant="body2">Total: {length}</Typography>
              )}
              <ActionsView items={actions} />
            </Fragment>
          }
        />
      )}
      {empty && !loading && (
        <EmptyView
          sx={{ py: 3 }}
          title={`No ${entity ?? 'items'}`}
          description={`When ${entity ?? 'items'} are created, they will appear here`}
        />
      )}
      {loading && <LoadingView sx={{ height: 300 }} />}
      {!empty && !loading && (
        <List sx={sx} dense>
          {children}
        </List>
      )}
    </Fragment>
  );
};
