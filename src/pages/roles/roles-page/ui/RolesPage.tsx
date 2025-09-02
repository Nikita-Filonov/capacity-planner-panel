import { BaseLayout } from '@/shared/ui/layout';
import { RolesWidget } from '@/widgets/role';
import { RolesPageBreadcrumbs } from './RolesPageBreadcrumbs';

const RolesPage = () => {
  return (
    <BaseLayout breadcrumbs={<RolesPageBreadcrumbs />}>
      <RolesWidget />
    </BaseLayout>
  );
};

export default RolesPage;
