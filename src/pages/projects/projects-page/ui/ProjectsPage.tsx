import { BaseLayout } from '@/shared/ui/layout';
import { ProjectsWidget } from '@/widgets/project';
import { ProjectsPageBreadcrumbs } from './ProjectsPageBreadcrumbs';

const ProjectsPage = () => {
  return (
    <BaseLayout breadcrumbs={<ProjectsPageBreadcrumbs />}>
      <ProjectsWidget />
    </BaseLayout>
  );
};

export default ProjectsPage;
