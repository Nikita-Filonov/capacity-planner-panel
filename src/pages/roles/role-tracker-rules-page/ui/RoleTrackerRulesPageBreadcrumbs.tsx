import { BaseBreadcrumbs } from '@/shared/ui/breadcrumb';
import { AppRoutes } from '@/shared/routing';
import {
  useAppRouteBuilder,
  useRoleTrackerRulesRouteParams,
} from '@/shared/routing/hooks';

export const RoleTrackerRulesPageBreadcrumbs = () => {
  const { getRolesTrackerRulesRoute } = useAppRouteBuilder();
  const { roleId } = useRoleTrackerRulesRouteParams();

  return (
    <BaseBreadcrumbs
      items={[
        { to: AppRoutes.HOME, label: 'Home' },
        { to: AppRoutes.ROLES, label: 'Roles' },
        {
          to: getRolesTrackerRulesRoute({ roleId: roleId.toString() }),
          label: 'Tracker rules',
        },
      ]}
    />
  );
};
