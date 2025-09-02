import { Box, Grid, Typography } from '@mui/material';
import { BaseLayout } from '@/shared/ui/layout';
import { RolesPreviewWidget } from '@/widgets/role';
import { UsersPreviewWidget } from '@/widgets/user';
import { ProjectsPreviewWidget } from '@/widgets/project';
import { HomePageBreadcrumbs } from './HomePageBreadcrumbs';

const HomePage = () => {
  return (
    <BaseLayout breadcrumbs={<HomePageBreadcrumbs />}>
      <Box sx={{ p: 3 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Welcome to Capacity Planner 👋
          </Typography>
        </Box>

        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <ProjectsPreviewWidget />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <UsersPreviewWidget />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <RolesPreviewWidget />
          </Grid>
        </Grid>
      </Box>
    </BaseLayout>
  );
};

export default HomePage;
