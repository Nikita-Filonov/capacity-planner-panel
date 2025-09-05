import { Box, List, type SxProps, type Theme, Typography } from '@mui/material';
import { type FC, Fragment, type PropsWithChildren, useMemo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import {
  ActionItem,
  ActionsView,
  EmptyView,
  HeaderView,
  LoadingView,
} from '@/shared/ui/views';
import { flatSx } from '@/shared/libs/theme';

type Props = {
  sx?: SxProps<Theme>;
  title?: string;
  entity?: string;
  length?: number;
  loading?: boolean;
  actions?: ActionItem[];
  dropZoneSx?: SxProps<Theme>;
  droppableId: string;
  dropDisabled?: boolean;
} & PropsWithChildren;

export const DroppableList: FC<Props> = (props) => {
  const {
    sx,
    title,
    entity,
    length,
    loading,
    actions,
    children,
    dropZoneSx,
    droppableId,
    dropDisabled,
  } = props;

  const droppable = useDroppable({
    id: droppableId,
    disabled: !!dropDisabled,
  });

  const empty = useMemo(() => length === 0, [length]);

  const droppableStyle = {
    borderRadius: 2,
    transition: 'all .12s ease-in-out',
    border: droppable.isOver ? '1px solid' : undefined,
    borderColor: droppable.isOver ? 'primary.main' : undefined,
    backgroundColor: droppable.isOver ? 'action.hover' : 'background.paper',
    ...(dropDisabled && { cursor: 'not-allowed', opacity: 0.7 }),
  } as const;

  const emptySx: SxProps<Theme> = [
    { p: 2 },
    droppableStyle,
    ...flatSx(dropZoneSx),
    ...flatSx(sx),
  ];

  const listSx: SxProps<Theme> = [
    { p: 1 },
    droppableStyle,
    ...flatSx(dropZoneSx),
    ...flatSx(sx),
  ];

  return (
    <Fragment>
      {title && (
        <HeaderView
          title={<Typography fontWeight="bold">{title}</Typography>}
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

      {loading && <LoadingView sx={{ height: 300 }} />}

      {!loading && empty && (
        <Box ref={droppable.setNodeRef} sx={emptySx}>
          <EmptyView
            sx={{ py: 3, m: 0 }}
            title={`No ${entity ?? 'items'}`}
            description={`When ${entity ?? 'items'} are created, they will appear here`}
          />
        </Box>
      )}

      {!loading && !empty && (
        <List sx={listSx} ref={droppable.setNodeRef} dense>
          {children}
        </List>
      )}
    </Fragment>
  );
};
