import { DetailsView } from '@/shared/ui/views';
import type { Role } from '@/entities/role/types';
import type { FC } from 'react';

type Props = {
  role: Role;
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
      ]}
    />
  );
};
