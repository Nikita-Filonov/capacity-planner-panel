import { BaseBreadcrumbs } from '@/shared/ui/breadcrumb';
import { AppRoutes } from '@/shared/routing';

export const HomePageBreadcrumbs = () => {
  return <BaseBreadcrumbs items={[{ to: AppRoutes.HOME, label: 'Home' }]} />;
};
