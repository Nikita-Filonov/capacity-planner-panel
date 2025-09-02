import { Box, Grid, Typography } from '@mui/material';
import { type FC } from 'react';
import { BaseChip } from '../../../shared/ui/chip';
import type { SprintCapacity } from '@/entities/sprint/types';
import { BaseProgress, BaseProgressLegend } from '@/shared/ui/progress';
import {
  formatPercent,
  formatSign,
  formatTimeUnit,
} from '@/shared/libs/format';
import { getDeltaColor } from '@/shared/libs/delta/color';

type Props = {
  capacity: SprintCapacity;
};

export const SprintCapacityView: FC<Props> = ({ capacity }) => {
  const units = formatTimeUnit(capacity.units);
  const planLabel = `${capacity.plan}${units}`;
  const factLabel = `${capacity.fact}${units}`;
  const deltaLabel = `${formatSign(capacity.delta)}${capacity.delta}${units}`;
  const utilization = (capacity.utilization || 0) * 100;

  return (
    <Box>
      <Grid container spacing={0.5}>
        <Grid size={{ sm: 4 }}>
          <Typography color={'text.secondary'} variant={'body2'}>
            Plan
          </Typography>
        </Grid>
        <Grid size={{ sm: 4 }}>
          <Typography color={'text.secondary'} variant={'body2'}>
            Fact
          </Typography>
        </Grid>
        <Grid size={{ sm: 4 }}>
          <Typography color={'text.secondary'} variant={'body2'}>
            Overload
          </Typography>
        </Grid>
        <Grid size={{ sm: 4 }}>
          <Typography variant={'h6'}>{planLabel}</Typography>
        </Grid>
        <Grid size={{ sm: 4 }}>
          <Typography variant={'h6'}>{factLabel}</Typography>
        </Grid>
        <Grid size={{ sm: 4 }}>
          <BaseChip label={deltaLabel} color={getDeltaColor(capacity.delta)} />
        </Grid>
      </Grid>
      <BaseProgress sx={{ mt: 1.5 }} value={utilization} />
      <BaseProgressLegend
        items={[
          { label: '0%' },
          {
            label: formatPercent(utilization),
            color: utilization > 100 ? 'error' : 'text.secondary',
          },
          { label: '100%' },
        ]}
      />
    </Box>
  );
};
