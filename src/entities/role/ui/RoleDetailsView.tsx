import { DetailsView } from '@/shared/ui/views';
import type { FullRole } from '@/entities/role/types';
import type { FC } from 'react';
import { RoleTrackerRulesChipsView } from '@/entities/role-tracker-rule/ui';

type Props = {
  role: FullRole;
};

export const RoleDetailsView: FC<Props> = ({ role }) => {
  return (
    <DetailsView
      items={[
        { label: 'ID', text: role.id, copyText: role.id.toString() },
        { label: 'Name', text: role.name, copyText: role.name },
        {
          label: 'Hours per day',
          text: role.hoursPerDay,
          copyText: role.hoursPerDay.toString(),
        },
        {
          label: 'Adjustment hours per sprint',
          text: role.adjustmentHoursPerSprint,
          copyText: role.adjustmentHoursPerSprint.toString(),
        },
        {
          label: 'Tracker rules',
          content: (
            <RoleTrackerRulesChipsView roleTrackerRules={role.trackerRules} />
          ),
        },
      ]}
    />
  );
};
