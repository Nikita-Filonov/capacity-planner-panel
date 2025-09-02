import { BaseLayout } from '@/shared/ui/layout';
import { UserVacationsWidget } from '@/widgets/user-vacation';
import { UserVacationsPageBreadcrumbs } from './UserVacationsPageBreadcrumbs';

const UserVacationsPage = () => {
  return (
    <BaseLayout breadcrumbs={<UserVacationsPageBreadcrumbs />}>
      <UserVacationsWidget />
    </BaseLayout>
  );
};

export default UserVacationsPage;
