import { BaseBreadcrumbs } from '@/shared/ui/breadcrumb';
import { AppRoutes } from '@/shared/routing';
import {
  useAppRouteBuilder,
  useUserVacationsRouteParams,
} from '@/shared/routing/hooks';

export const UserVacationsPageBreadcrumbs = () => {
  const { getUserVacationsRoute } = useAppRouteBuilder();
  const { userId } = useUserVacationsRouteParams();

  return (
    <BaseBreadcrumbs
      items={[
        { to: AppRoutes.HOME, label: 'Home' },
        { to: AppRoutes.USERS, label: 'Users' },
        {
          to: getUserVacationsRoute({ userId: userId.toString() }),
          label: 'Vacations',
        },
      ]}
    />
  );
};
