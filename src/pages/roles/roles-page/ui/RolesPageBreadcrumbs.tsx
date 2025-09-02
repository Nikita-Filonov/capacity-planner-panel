import { BaseBreadcrumbs } from '@/shared/ui/breadcrumb';
import { AppRoutes } from '@/shared/routing';

export const RolesPageBreadcrumbs = () => {
  return (
    <BaseBreadcrumbs
      items={[
        { to: AppRoutes.HOME, label: 'Home' },
        { to: AppRoutes.ROLES, label: 'Roles' },
      ]}
    />
  );
};
