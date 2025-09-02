import { SprintDetailsToolbar } from '@/entities/sprint/ui';
import { useSprintDetailsRouteParams } from '@/shared/routing/hooks';
import { BaseLayout } from '@/shared/ui/layout';
import { SprintCapacityWidget, SprintDetailsWidget } from '@/widgets/sprint';
import { Grid } from '@mui/material';
import { SprintTasksByUserWidget } from '@/widgets/sprint-task';
import { SprintDetailsPageBreadcrumbs } from './SprintDetailsPageBreadcrumbs';
import { useSprintDetailsRefresh } from '@/pages/sprints/sprint-details-page/hooks';

const SprintDetailsPage = () => {
  const { sprintId, projectId } = useSprintDetailsRouteParams();
  const { loading, onRefresh } = useSprintDetailsRefresh(sprintId);

  return (
    <BaseLayout breadcrumbs={<SprintDetailsPageBreadcrumbs />}>
      <SprintDetailsToolbar loading={loading} onRefresh={onRefresh} />
      <Grid sx={{ mt: 2 }} container spacing={2}>
        <Grid size={{ md: 6, sm: 12 }}>
          <SprintDetailsWidget sprintId={sprintId} />
        </Grid>
        <Grid size={{ md: 6, sm: 12 }}>
          <SprintCapacityWidget sprintId={sprintId} />
        </Grid>
        <Grid size={{ sm: 12 }}>
          <SprintTasksByUserWidget sprintId={sprintId} projectId={projectId} />
        </Grid>
      </Grid>
    </BaseLayout>
  );
};

export default SprintDetailsPage;
