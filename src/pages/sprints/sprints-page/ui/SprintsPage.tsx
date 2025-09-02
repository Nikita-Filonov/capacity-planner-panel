import { BaseLayout } from '@/shared/ui/layout';
import { SprintsWidget } from '@/widgets/sprint';
import { SprintsPageBreadcrumbs } from './SprintsPageBreadcrumbs';

const SprintsPage = () => {
  return (
    <BaseLayout breadcrumbs={<SprintsPageBreadcrumbs />}>
      <SprintsWidget />
    </BaseLayout>
  );
};

export default SprintsPage;
