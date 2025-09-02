import { BaseBreadcrumbs } from '@/shared/ui/breadcrumb';
import { AppRoutes } from '@/shared/routing';
import {
  useAppRouteBuilder,
  useSprintsRouteParams,
} from '@/shared/routing/hooks';

export const SprintsPageBreadcrumbs = () => {
  const { getSprintsRoute } = useAppRouteBuilder();
  const { projectId } = useSprintsRouteParams();

  return (
    <BaseBreadcrumbs
      items={[
        { to: AppRoutes.HOME, label: 'Home' },
        { to: AppRoutes.PROJECTS, label: 'Projects' },
        {
          to: getSprintsRoute({ projectId: projectId.toString() }),
          label: 'Sprints',
        },
      ]}
    />
  );
};
