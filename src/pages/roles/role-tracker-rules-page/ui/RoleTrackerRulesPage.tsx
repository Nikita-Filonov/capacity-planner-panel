import { BaseLayout } from '@/shared/ui/layout';
import { RoleTrackerRulesWidget } from '@/widgets/role-tracker-rule';
import { RoleTrackerRulesPageBreadcrumbs } from './RoleTrackerRulesPageBreadcrumbs';

const RoleTrackerRulesPage = () => {
  return (
    <BaseLayout breadcrumbs={<RoleTrackerRulesPageBreadcrumbs />}>
      <RoleTrackerRulesWidget />
    </BaseLayout>
  );
};

export default RoleTrackerRulesPage;
