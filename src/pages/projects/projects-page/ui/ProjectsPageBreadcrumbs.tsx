import { BaseBreadcrumbs } from '@/shared/ui/breadcrumb';
import { AppRoutes } from '@/shared/routing';

export const ProjectsPageBreadcrumbs = () => {
  return (
    <BaseBreadcrumbs
      items={[
        { to: AppRoutes.HOME, label: 'Home' },
        { to: AppRoutes.PROJECTS, label: 'Projects' },
      ]}
    />
  );
};
