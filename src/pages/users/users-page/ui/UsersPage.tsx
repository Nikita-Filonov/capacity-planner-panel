import { BaseLayout } from '@/shared/ui/layout';
import { UsersWidget } from '@/widgets/user';
import { UsersPageBreadcrumbs } from './UsersPageBreadcrumbs';

const UsersPage = () => {
  return (
    <BaseLayout breadcrumbs={<UsersPageBreadcrumbs />}>
      <UsersWidget />
    </BaseLayout>
  );
};

export default UsersPage;
