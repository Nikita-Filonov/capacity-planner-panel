import { BaseBreadcrumbs } from '@/shared/ui/breadcrumb';
import { AppRoutes } from '@/shared/routing';

export const UsersPageBreadcrumbs = () => {
  return (
    <BaseBreadcrumbs
      items={[
        { to: AppRoutes.HOME, label: 'Home' },
        { to: AppRoutes.USERS, label: 'Users' },
      ]}
    />
  );
};
