import { BaseBreadcrumbs } from '@/shared/ui/breadcrumb';
import { AppRoutes } from '@/shared/routing';
import {
  useAppRouteBuilder,
  useSprintDetailsRouteParams,
} from '@/shared/routing/hooks';

export const SprintDetailsPageBreadcrumbs = () => {
  const { getSprintsRoute, getSprintDetailsRoute } = useAppRouteBuilder();
  const { sprintId, projectId } = useSprintDetailsRouteParams();

  return (
    <BaseBreadcrumbs
      items={[
        { to: AppRoutes.HOME, label: 'Home' },
        { to: AppRoutes.PROJECTS, label: 'Projects' },
        {
          to: getSprintsRoute({ projectId: projectId.toString() }),
          label: 'Sprints',
        },
        {
          to: getSprintDetailsRoute({
            sprintId: sprintId.toString(),
            projectId: projectId.toString(),
          }),
          label: 'Details',
        },
      ]}
    />
  );
};
